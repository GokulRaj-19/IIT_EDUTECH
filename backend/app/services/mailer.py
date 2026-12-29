import logging
import smtplib
from email.message import EmailMessage
from flask import current_app

logger = logging.getLogger(__name__)


def is_mailer_configured() -> bool:
    """Return True only when SMTP host and recipient enquiry email are set."""
    cfg = current_app.config
    return bool(cfg.get("SMTP_HOST") and cfg.get("ENQUIRY_NOTIFY_EMAIL"))


def send_enquiry_notification(inquiry) -> bool:
    """Send an email notification for a newly saved inquiry when SMTP is configured.

    Returns True if sent, False if skipped or delivery failed (never raises).
    """
    if not is_mailer_configured():
        return False

    cfg = current_app.config
    recipient = cfg["ENQUIRY_NOTIFY_EMAIL"]
    sender = cfg.get("SMTP_USER") or recipient

    msg = EmailMessage()
    msg["Subject"] = f"[IIT Academy] New Enquiry: {inquiry.full_name} ({inquiry.track_slug})"
    msg["From"] = sender
    msg["To"] = recipient

    body_lines = [
        "New enquiry received on IIT Academy:",
        "",
        f"Name:   {inquiry.full_name}",
        f"Phone:  {inquiry.phone_whatsapp}",
        f"Email:  {inquiry.email or 'Not provided'}",
        f"Course: {inquiry.track_slug}",
        f"Level:  {inquiry.level or 'Not specified'}",
        f"Mode:   {inquiry.mode}",
        f"Source: {inquiry.source_cta}",
        f"Notes:  {inquiry.notes or 'None'}",
    ]
    msg.set_content("\n".join(body_lines))

    try:
        with smtplib.SMTP(cfg["SMTP_HOST"], cfg.get("SMTP_PORT", 587), timeout=10) as server:
            if cfg.get("SMTP_USE_TLS", True):
                server.starttls()
            if cfg.get("SMTP_USER") and cfg.get("SMTP_PASSWORD"):
                server.login(cfg["SMTP_USER"], cfg["SMTP_PASSWORD"])
            server.send_message(msg)
        return True
    except Exception:
        logger.exception("Failed to send enquiry notification email")
        return False
