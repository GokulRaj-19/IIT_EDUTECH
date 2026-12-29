from flask import Flask
from flask_cors import CORS
from .config import Config
from .extensions import db, limiter, migrate
from .routes.health import health_bp
from .routes.curriculum import curriculum_bp
from .routes.inquiries import inquiries_bp
from .routes.admin import admin_bp


def create_app(config_class=Config):
    """Application factory for the IIT Academy Flask API."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    CORS(
        app,
        supports_credentials=True,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
    )
    db.init_app(app)
    migrate.init_app(app, db)
    limiter.init_app(app)

    from . import models  # noqa: F401

    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(curriculum_bp, url_prefix="/api")
    app.register_blueprint(inquiries_bp, url_prefix="/api")
    app.register_blueprint(admin_bp, url_prefix="/api")

    return app
