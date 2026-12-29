from flask import Blueprint, jsonify, request
from ..models import Track

curriculum_bp = Blueprint("curriculum", __name__)


@curriculum_bp.get("/tracks")
def list_tracks():
    """Return all tracks with nested experience levels, modules, and tech tags."""
    tracks = Track.query.order_by(Track.display_order.asc()).all()
    return jsonify({"tracks": [t.to_dict() for t in tracks]}), 200


@curriculum_bp.get("/search")
def search_curriculum():
    """Search across tracks, capstones, module titles, topics, and tech tags."""
    query = (request.args.get("q") or "").strip().lower()
    if not query:
        return jsonify({"results": []}), 200

    tracks = Track.query.order_by(Track.display_order.asc()).all()
    results = []

    for track in tracks:
        if query in track.title.lower() or query in track.summary.lower():
            results.append(
                {
                    "type": "track",
                    "track_slug": track.slug,
                    "level": "Beginner",
                    "title": track.title,
                    "subtitle": track.summary,
                }
            )

        for lvl in track.levels:
            tags_match = any(query in tag.lower() for tag in (lvl.tech_tags or []))
            capstone_match = query in lvl.capstone_title.lower()
            if tags_match or capstone_match:
                results.append(
                    {
                        "type": "capstone",
                        "track_slug": track.slug,
                        "level": lvl.level,
                        "title": f"{track.short_label} ({lvl.level}) — {lvl.capstone_title}",
                        "subtitle": ", ".join(lvl.tech_tags or []),
                    }
                )

            for mod in lvl.modules:
                topic_match = any(query in topic.lower() for topic in (mod.topics or []))
                if query in mod.title.lower() or topic_match:
                    results.append(
                        {
                            "type": "module",
                            "track_slug": track.slug,
                            "level": lvl.level,
                            "title": f"Phase {mod.phase_number}: {mod.title}",
                            "subtitle": f"{track.short_label} • {lvl.level} • {mod.hours} hrs",
                        }
                    )

    return jsonify({"results": results[:12]}), 200
