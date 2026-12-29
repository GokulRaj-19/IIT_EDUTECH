import pytest
from app import create_app
from app.config import Config
from app.extensions import db
from app.models import AdminUser
from app.seed import seed_database


class TestConfig(Config):
    TESTING = True
    SECRET_KEY = "test-secret-key"
    SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
    RATELIMIT_ENABLED = False
    SESSION_COOKIE_SECURE = False
    SMTP_HOST = ""
    ENQUIRY_NOTIFY_EMAIL = ""


@pytest.fixture()
def client():
    app = create_app(TestConfig)
    with app.app_context():
        seed_database()
        admin = AdminUser(email="admin@test.local", role="admin")
        admin.set_password("StrongPass123!")
        db.session.add(admin)
        db.session.commit()
        yield app.test_client()
        db.session.remove()
        db.drop_all()


def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.get_json()["status"] == "ok"


def test_list_tracks(client):
    res = client.get("/api/tracks")
    assert res.status_code == 200
    data = res.get_json()
    assert len(data["tracks"]) == 4
    assert "Beginner" in data["tracks"][0]["levels"]


def test_search_curriculum(client):
    res = client.get("/api/search?q=Flutter")
    assert res.status_code == 200
    results = res.get_json()["results"]
    assert len(results) > 0
    assert any(item["track_slug"] == "mobile-flutter" for item in results)


def test_create_inquiry_validation_error(client):
    res = client.post("/api/inquiries", json={})
    assert res.status_code == 400
    body = res.get_json()
    assert body["error"] == "Validation failed"
    assert "full_name" in body["fields"]
    assert "phone_whatsapp" in body["fields"]


def test_inquiries_protected_without_login(client):
    assert client.get("/api/inquiries").status_code == 401
    assert client.get("/api/admin/inquiries").status_code == 401
    assert client.get("/api/admin/inquiries/export").status_code == 401
    assert client.get("/api/admin/me").status_code == 401


def test_admin_auth_and_inquiry_workflow(client):
    # Invalid credentials rejected
    bad = client.post(
        "/api/admin/login",
        json={"email": "admin@test.local", "password": "wrong"},
    )
    assert bad.status_code == 401

    # Public submission succeeds
    payload = {
        "full_name": "Karthik Sundaram",
        "phone_whatsapp": "+91 98765 43210",
        "email": "karthik@example.com",
        "track_slug": "Full Stack with Python",
        "level": "Beginner",
        "mode": "Madurai Campus",
        "source_cta": "Book Campus Visit",
    }
    create_res = client.post("/api/inquiries", json=payload)
    assert create_res.status_code == 201
    inquiry_id = create_res.get_json()["inquiry"]["id"]

    # Login succeeds
    login_res = client.post(
        "/api/admin/login",
        json={"email": "admin@test.local", "password": "StrongPass123!"},
    )
    assert login_res.status_code == 200
    assert login_res.get_json()["admin"]["email"] == "admin@test.local"

    # Session check works
    me_res = client.get("/api/admin/me")
    assert me_res.status_code == 200
    assert me_res.get_json()["authenticated"] is True

    # List & counts work
    list_res = client.get("/api/admin/inquiries")
    assert list_res.status_code == 200
    body = list_res.get_json()
    assert len(body["inquiries"]) == 1
    assert body["counts"]["new"] == 1
    assert body["counts"]["total"] == 1

    # Update status & notes
    patch_res = client.patch(
        f"/api/admin/inquiries/{inquiry_id}",
        json={"status": "contacted", "admin_notes": "Scheduled call for Monday."},
    )
    assert patch_res.status_code == 200
    updated = patch_res.get_json()["inquiry"]
    assert updated["status"] == "contacted"
    assert updated["admin_notes"] == "Scheduled call for Monday."

    # CSV export works
    csv_res = client.get("/api/admin/inquiries/export")
    assert csv_res.status_code == 200
    assert csv_res.mimetype == "text/csv"
    assert b"Karthik Sundaram" in csv_res.data

    # Delete works
    del_res = client.delete(f"/api/admin/inquiries/{inquiry_id}")
    assert del_res.status_code == 200
    assert client.get("/api/admin/inquiries").get_json()["counts"]["total"] == 0

    # Logout clears session
    assert client.post("/api/admin/logout").status_code == 200
    assert client.get("/api/admin/inquiries").status_code == 401
