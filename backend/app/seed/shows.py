from ..core.database import get_db


DEMO_SHOWS = [
    {
        "id": "show-001",
        "show_title": "Riverfront Biennial",
        "venue": "Riverfront Arts Center",
        "city_state": "Cincinnati, OH",
        "deadline": "2026-05-14",
        "entry_fee": "$35",
        "status": "Applied",
        "contact_person": "Nadia Flores",
        "created_at": "2026-04-24T18:10:00+00:00",
        "updated_at": "2026-04-24T18:10:00+00:00",
        "submitted_artwork_ids": ["art-002", "art-001"],
    },
    {
        "id": "show-002",
        "show_title": "Material Language",
        "venue": "Monarch Gallery",
        "city_state": "Chicago, IL",
        "deadline": "2026-06-06",
        "entry_fee": "$40",
        "status": "Accepted",
        "contact_person": "Ari Levin",
        "created_at": "2026-04-24T18:15:00+00:00",
        "updated_at": "2026-04-24T18:15:00+00:00",
        "submitted_artwork_ids": ["art-003"],
    },
]


def seed_shows() -> None:
    with get_db() as connection:
        row = connection.execute("SELECT COUNT(*) AS count FROM shows").fetchone()
        if row["count"] > 0:
            return

        for show in DEMO_SHOWS:
            connection.execute(
                """
                INSERT INTO shows (
                    id, show_title, venue, city_state, deadline, entry_fee,
                    status, contact_person, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    show["id"],
                    show["show_title"],
                    show["venue"],
                    show["city_state"],
                    show["deadline"],
                    show["entry_fee"],
                    show["status"],
                    show["contact_person"],
                    show["created_at"],
                    show["updated_at"],
                ),
            )

            for artwork_id in show["submitted_artwork_ids"]:
                connection.execute(
                    "INSERT INTO show_artworks (show_id, artwork_id) VALUES (?, ?)",
                    (show["id"], artwork_id),
                )

        connection.commit()
