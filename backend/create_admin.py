"""One-time script to create or update the bootstrap admin user from backend/.env."""
import os
from dotenv import load_dotenv
from app import create_app
from app.extensions import db
from app.models import AdminUser

load_dotenv()


def ensure_admin():
    email = os.getenv("ADMIN_EMAIL", "").strip().lower()
    password = os.getenv("ADMIN_PASSWORD", "")

    if not email or not password:
        raise SystemExit(
            "Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before running this script."
        )

    app = create_app()
    with app.app_context():
        db.create_all()
        admin = AdminUser.query.filter_by(email=email).first()
        if admin:
            admin.set_password(password)
            print(f"Updated password for existing admin: {email}")
        else:
            admin = AdminUser(email=email, role="admin")
            admin.set_password(password)
            db.session.add(admin)
            print(f"Created admin user: {email}")
        db.session.commit()


if __name__ == "__main__":
    ensure_admin()
