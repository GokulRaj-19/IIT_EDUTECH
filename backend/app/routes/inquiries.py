import re
from flask import Blueprint, jsonify, request
from sqlalchemy.exc import SQLAlchemyError
from ..extensions import db, limiter
from ..models import Inquiry
from ..services.mailer import send_enquiry_notification
from .admin import admin_required

inquiries_bp = Blueprint("inquiries", __name__)

VALID_MODES = {"Madurai Campus", "Online"}
VALID_SOURCES = {
    "Enquire Now",
    "Book Campus Visit",
    "Advisor Callback",
    "Explore Full Syllabus",
}
PHONE_PATTERN = re.compile(r"^[+\d\s()-]{7,20}$")
EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


@inquiries_bp.post("/inquiries")
@limiter.limit("20 per hour")
def create_inquiry():
    """Validate and persist an Enquire Now, Campus Visit, or Advisor Callback submission."""
    data = request.get_json(silent=True) or {}

    full_name = (data.get("full_name") or "").strip()
    phone_whatsapp = (data.get("phone_whatsapp") or "").strip()
    email = (data.get("email") or "").strip() or None
    track_slug = (data.get("track_slug") or "").strip()
    level = (data.get("level") or "").strip() or None
    mode = (data.get("mode") or "").strip()
    source_cta = (data.get("source_cta") or "Advisor Callback").strip()
    notes = (data.get("notes") or "").strip() or None

    errors = {}
    digits_only = re.sub(r"\D", "", phone_whatsapp)
    if len(full_name) < 2:
        errors["full_name"] = "Enter your full name (at least 2 characters)."
    if not PHONE_PATTERN.match(phone_whatsapp) or not (10 <= len(digits_only) <= 15):
        errors["phone_whatsapp"] = "Enter a valid 10-digit phone or WhatsApp number."
    if email and not EMAIL_PATTERN.match(email):
        errors["email"] = "Enter a valid email address."
    if not track_slug:
        errors["track_slug"] = "Please select a track of interest."
    if mode not in VALID_MODES:
        errors["mode"] = "Mode must be 'Madurai Campus' or 'Online'."
    if source_cta not in VALID_SOURCES:
        source_cta = "Advisor Callback"

    if errors:
        return jsonify({"error": "Validation failed", "fields": errors}), 400

    inquiry = Inquiry(
        full_name=full_name,
        phone_whatsapp=phone_whatsapp,
        email=email,
        track_slug=track_slug,
        level=level,
        mode=mode,
        source_cta=source_cta,
        notes=notes,
    )
    try:
        db.session.add(inquiry)
        db.session.commit()
    except SQLAlchemyError:
        db.session.rollback()
        return (
            jsonify(
                {
                    "error": "Database connection failed. Please update the PostgreSQL password in backend/.env and ensure the iit_academy database exists."
                }
            ),
            503,
        )

    send_enquiry_notification(inquiry)

    return (
        jsonify(
            {
                "message": "Your request has been logged. An engineering advisor from IIT Academy (K.Puthur, Madurai) will reach out shortly.",
                "inquiry": inquiry.to_dict(),
            }
        ),
        201,
    )


@inquiries_bp.get("/inquiries")
@admin_required
def list_inquiries():
    """Return recent inquiries (admin only, newest first)."""
    items = Inquiry.query.order_by(Inquiry.created_at.desc()).limit(50).all()
    return jsonify({"inquiries": [item.to_dict() for item in items]}), 200
