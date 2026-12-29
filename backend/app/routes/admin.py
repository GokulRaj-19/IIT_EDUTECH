import csv
import io
from functools import wraps
from flask import Blueprint, Response, jsonify, request, session
from sqlalchemy import func, or_
from sqlalchemy.exc import SQLAlchemyError
from ..extensions import db, limiter
from ..models import AdminUser, Inquiry

admin_bp = Blueprint("admin", __name__)

VALID_STATUSES = {"new", "contacted", "enrolled", "closed"}


def admin_required(fn):
    """Require an authenticated admin session."""

    @wraps(fn)
    def wrapper(*args, **kwargs):
        admin_id = session.get("admin_id")
        if not admin_id:
            return jsonify({"error": "Authentication required."}), 401
        if session.get("admin_role") != "admin":
            return jsonify({"error": "Admin access required."}), 403
        return fn(*args, **kwargs)

    return wrapper


def _db_unavailable_response():
    return (
        jsonify(
            {
                "error": "Database connection is not configured yet. Please update backend/.env."
            }
        ),
        503,
    )


def _apply_inquiry_filters(query):
    status = (request.args.get("status") or "").strip().lower()
    search = (request.args.get("q") or "").strip()

    if status and status != "all" and status in VALID_STATUSES:
        query = query.filter(Inquiry.status == status)

    if search:
        like_term = f"%{search}%"
        query = query.filter(
            or_(
                Inquiry.full_name.ilike(like_term),
                Inquiry.phone_whatsapp.ilike(like_term),
                Inquiry.email.ilike(like_term),
                Inquiry.track_slug.ilike(like_term),
                Inquiry.notes.ilike(like_term),
                Inquiry.admin_notes.ilike(like_term),
            )
        )
    return query


@admin_bp.post("/admin/login")
@limiter.limit("10 per minute")
def admin_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400

    try:
        admin = AdminUser.query.filter_by(email=email).first()
    except SQLAlchemyError:
        db.session.rollback()
        return _db_unavailable_response()

    if not admin or not admin.check_password(password):
        return jsonify({"error": "Invalid email or password."}), 401

    session.clear()
    session["admin_id"] = admin.id
    session["admin_role"] = admin.role
    return jsonify({"admin": admin.to_dict()}), 200


@admin_bp.post("/admin/logout")
def admin_logout():
    session.clear()
    return jsonify({"message": "Signed out."}), 200


@admin_bp.get("/admin/me")
def admin_me():
    admin_id = session.get("admin_id")
    if not admin_id:
        return jsonify({"authenticated": False, "admin": None}), 401

    try:
        admin = db.session.get(AdminUser, admin_id)
    except SQLAlchemyError:
        db.session.rollback()
        return _db_unavailable_response()

    if not admin:
        session.clear()
        return jsonify({"authenticated": False, "admin": None}), 401

    return jsonify({"authenticated": True, "admin": admin.to_dict()}), 200


@admin_bp.get("/admin/inquiries")
@admin_required
def admin_list_inquiries():
    try:
        filtered = _apply_inquiry_filters(Inquiry.query)
        items = filtered.order_by(Inquiry.created_at.desc()).limit(200).all()

        counts_rows = (
            db.session.query(Inquiry.status, func.count(Inquiry.id))
            .group_by(Inquiry.status)
            .all()
        )
        counts = {status: 0 for status in VALID_STATUSES}
        total = 0
        for status, cnt in counts_rows:
            if status in counts:
                counts[status] = cnt
            total += cnt
        counts["total"] = total
    except SQLAlchemyError:
        db.session.rollback()
        return _db_unavailable_response()

    return (
        jsonify(
            {
                "inquiries": [item.to_dict() for item in items],
                "counts": counts,
            }
        ),
        200,
    )


@admin_bp.patch("/admin/inquiries/<int:inquiry_id>")
@admin_required
def admin_update_inquiry(inquiry_id: int):
    data = request.get_json(silent=True) or {}

    try:
        inquiry = db.session.get(Inquiry, inquiry_id)
        if not inquiry:
            return jsonify({"error": "Enquiry not found."}), 404

        if "status" in data:
            next_status = str(data.get("status") or "").strip().lower()
            if next_status not in VALID_STATUSES:
                return jsonify({"error": "Invalid status value."}), 400
            inquiry.status = next_status

        if "admin_notes" in data:
            raw_notes = data.get("admin_notes")
            inquiry.admin_notes = str(raw_notes).strip() if raw_notes is not None else None

        db.session.commit()
    except SQLAlchemyError:
        db.session.rollback()
        return _db_unavailable_response()

    return jsonify({"inquiry": inquiry.to_dict()}), 200


@admin_bp.delete("/admin/inquiries/<int:inquiry_id>")
@admin_required
def admin_delete_inquiry(inquiry_id: int):
    try:
        inquiry = db.session.get(Inquiry, inquiry_id)
        if not inquiry:
            return jsonify({"error": "Enquiry not found."}), 404
        db.session.delete(inquiry)
        db.session.commit()
    except SQLAlchemyError:
        db.session.rollback()
        return _db_unavailable_response()

    return jsonify({"message": "Enquiry deleted."}), 200


@admin_bp.get("/admin/inquiries/export")
@admin_required
def admin_export_inquiries():
    try:
        items = (
            _apply_inquiry_filters(Inquiry.query)
            .order_by(Inquiry.created_at.desc())
            .all()
        )
    except SQLAlchemyError:
        db.session.rollback()
        return _db_unavailable_response()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(
        [
            "ID",
            "Name",
            "Phone / WhatsApp",
            "Email",
            "Course / Track",
            "Level",
            "Mode",
            "Source",
            "Status",
            "Notes",
            "Admin Notes",
            "Created At",
        ]
    )
    for item in items:
        writer.writerow(
            [
                item.id,
                item.full_name,
                item.phone_whatsapp,
                item.email or "",
                item.track_slug,
                item.level or "",
                item.mode,
                item.source_cta,
                item.status,
                item.notes or "",
                item.admin_notes or "",
                item.created_at.isoformat() if item.created_at else "",
            ]
        )

    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=iit_academy_inquiries.csv"},
    )
