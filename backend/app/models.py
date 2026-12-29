from datetime import datetime, timezone
from werkzeug.security import check_password_hash, generate_password_hash
from .extensions import db


class Track(db.Model):
    __tablename__ = "tracks"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(50), unique=True, nullable=False, index=True)
    short_label = db.Column(db.String(40), nullable=False)
    title = db.Column(db.String(120), nullable=False)
    hero_highlight = db.Column(db.String(160), nullable=False)
    summary = db.Column(db.Text, nullable=False)
    display_order = db.Column(db.Integer, nullable=False, default=0)

    levels = db.relationship(
        "TrackLevel",
        back_populates="track",
        cascade="all, delete-orphan",
        order_by="TrackLevel.id",
    )

    def to_dict(self):
        return {
            "id": self.id,
            "slug": self.slug,
            "short_label": self.short_label,
            "title": self.title,
            "hero_highlight": self.hero_highlight,
            "summary": self.summary,
            "display_order": self.display_order,
            "levels": {lvl.level: lvl.to_dict() for lvl in self.levels},
        }


class TrackLevel(db.Model):
    __tablename__ = "track_levels"
    __table_args__ = (
        db.UniqueConstraint("track_id", "level", name="uq_track_level"),
    )

    id = db.Column(db.Integer, primary_key=True)
    track_id = db.Column(
        db.Integer, db.ForeignKey("tracks.id", ondelete="CASCADE"), nullable=False
    )
    level = db.Column(db.String(30), nullable=False)
    duration_weeks = db.Column(db.Integer, nullable=False)
    format_label = db.Column(db.String(60), nullable=False)
    capstone_title = db.Column(db.String(160), nullable=False)
    capstone_description = db.Column(db.Text, nullable=False)
    tech_tags = db.Column(db.JSON, nullable=False, default=list)

    track = db.relationship("Track", back_populates="levels")
    modules = db.relationship(
        "Module",
        back_populates="track_level",
        cascade="all, delete-orphan",
        order_by="Module.phase_number",
    )

    def to_dict(self):
        return {
            "id": self.id,
            "level": self.level,
            "duration_weeks": self.duration_weeks,
            "format_label": self.format_label,
            "capstone_title": self.capstone_title,
            "capstone_description": self.capstone_description,
            "tech_tags": self.tech_tags or [],
            "modules": [m.to_dict() for m in self.modules],
        }


class Module(db.Model):
    __tablename__ = "modules"

    id = db.Column(db.Integer, primary_key=True)
    track_level_id = db.Column(
        db.Integer, db.ForeignKey("track_levels.id", ondelete="CASCADE"), nullable=False
    )
    phase_number = db.Column(db.Integer, nullable=False)
    title = db.Column(db.String(160), nullable=False)
    module_type = db.Column(db.String(30), nullable=False)
    hours = db.Column(db.Integer, nullable=False)
    topics = db.Column(db.JSON, nullable=False, default=list)
    assignment = db.Column(db.String(255), nullable=False)

    track_level = db.relationship("TrackLevel", back_populates="modules")

    def to_dict(self):
        return {
            "id": self.id,
            "phase_number": self.phase_number,
            "title": self.title,
            "module_type": self.module_type,
            "hours": self.hours,
            "topics": self.topics or [],
            "assignment": self.assignment,
        }


class Inquiry(db.Model):
    __tablename__ = "inquiries"

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    phone_whatsapp = db.Column(db.String(30), nullable=False)
    email = db.Column(db.String(120), nullable=True)
    track_slug = db.Column(db.String(50), nullable=False, index=True)
    level = db.Column(db.String(30), nullable=True)
    mode = db.Column(db.String(40), nullable=False)
    source_cta = db.Column(db.String(60), nullable=False, default="Advisor Callback")
    status = db.Column(db.String(20), nullable=False, default="new", index=True)
    admin_notes = db.Column(db.Text, nullable=True)
    notes = db.Column(db.Text, nullable=True)
    created_at = db.Column(
        db.DateTime(timezone=True),
        nullable=False,
        index=True,
        default=lambda: datetime.now(timezone.utc),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "full_name": self.full_name,
            "phone_whatsapp": self.phone_whatsapp,
            "email": self.email,
            "track_slug": self.track_slug,
            "level": self.level,
            "mode": self.mode,
            "source_cta": self.source_cta,
            "status": self.status,
            "admin_notes": self.admin_notes,
            "notes": self.notes,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class AdminUser(db.Model):
    __tablename__ = "admin_users"

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(30), nullable=False, default="admin")
    created_at = db.Column(
        db.DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    def set_password(self, raw_password: str) -> None:
        self.password_hash = generate_password_hash(raw_password)

    def check_password(self, raw_password: str) -> bool:
        return check_password_hash(self.password_hash, raw_password)

    def to_dict(self):
        return {
            "id": self.id,
            "email": self.email,
            "role": self.role,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
