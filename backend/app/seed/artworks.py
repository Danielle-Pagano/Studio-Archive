import json

from ..core.database import get_db


DEMO_ARTWORKS = [
    {
        "id": "art-001",
        "inventory_number": "DP-2026-014",
        "title": "Salt Light Study",
        "image": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80",
        "year": 2026,
        "medium": "Oil, cold wax, and pastel on panel",
        "dimensions": "36 x 48 in",
        "price": "$3,800",
        "status": "Available",
        "series": "Tidal Memory",
        "current_location": "Studio wall A3",
        "description": "Layered marks and softened edges hold the feeling of late shoreline light without collapsing into literal landscape.",
        "notes": "Framed in white maple for May collector preview.",
        "tags": ["coastal", "abstract", "large-scale"],
        "created_at": "2026-04-24T18:00:00+00:00",
        "updated_at": "2026-04-24T18:00:00+00:00",
    },
    {
        "id": "art-002",
        "inventory_number": "DP-2026-011",
        "title": "Quiet Structure",
        "image": "https://images.unsplash.com/photo-1578301979108-0f5b1f63d4d3?auto=format&fit=crop&w=1200&q=80",
        "year": 2026,
        "medium": "Acrylic and graphite on canvas",
        "dimensions": "24 x 30 in",
        "price": "$2,100",
        "status": "Submitted",
        "series": "Interior Forms",
        "current_location": "Submitted to Riverfront Biennial",
        "description": "A restrained architectural composition balancing negative space, dusty neutrals, and sharp graphite scaffolding.",
        "notes": "Submission includes detail image and alternate crop.",
        "tags": ["geometric", "neutral", "juried-show"],
        "created_at": "2026-04-24T18:05:00+00:00",
        "updated_at": "2026-04-24T18:05:00+00:00",
    },
]


def seed_artworks() -> None:
    with get_db() as connection:
        row = connection.execute("SELECT COUNT(*) AS count FROM artworks").fetchone()
        if row["count"] > 0:
            return

        for artwork in DEMO_ARTWORKS:
            connection.execute(
                """
                INSERT INTO artworks (
                    id, inventory_number, title, image, year, medium, dimensions, price,
                    status, series, current_location, description, notes, tags,
                    created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    artwork["id"],
                    artwork["inventory_number"],
                    artwork["title"],
                    artwork["image"],
                    artwork["year"],
                    artwork["medium"],
                    artwork["dimensions"],
                    artwork["price"],
                    artwork["status"],
                    artwork["series"],
                    artwork["current_location"],
                    artwork["description"],
                    artwork["notes"],
                    json.dumps(artwork["tags"]),
                    artwork["created_at"],
                    artwork["updated_at"],
                ),
            )

        connection.commit()
