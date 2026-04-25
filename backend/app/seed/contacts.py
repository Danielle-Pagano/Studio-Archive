from ..core.database import get_db


DEMO_CONTACTS = [
    {
        "id": "contact-001",
        "name": "Nadia Flores",
        "relationship_type": "Curator",
        "context": "Met through Riverfront Biennial jury preview.",
        "city_location": "Cincinnati, OH",
        "preferred_contact_method": "Email",
        "email": "nadia@riverfrontarts.org",
        "phone_number": "",
        "website": "https://riverfrontarts.org",
        "instagram": "@nadia.curates",
        "last_meaningful_touchpoint": "Sent updated exhibition images and statement.",
        "follow_up_date": "2026-05-20",
        "notes": "Warm contact. Interested in newer panel works.",
        "created_at": "2026-04-24T18:20:00+00:00",
        "updated_at": "2026-04-24T18:20:00+00:00",
    },
    {
        "id": "contact-002",
        "name": "Elena Park",
        "relationship_type": "Gallery",
        "context": "Visited spring open studios and requested price sheet.",
        "city_location": "Chicago, IL",
        "preferred_contact_method": "Email",
        "email": "elena@parkgallery.com",
        "phone_number": "312-555-0147",
        "website": "https://parkgallery.com",
        "instagram": "@parkgallery",
        "last_meaningful_touchpoint": "Shared collector PDF and current inventory.",
        "follow_up_date": "2026-06-03",
        "notes": "Interested in medium-scale abstracts for fall placement.",
        "created_at": "2026-04-24T18:25:00+00:00",
        "updated_at": "2026-04-24T18:25:00+00:00",
    },
    {
        "id": "contact-003",
        "name": "Marcus Hill",
        "relationship_type": "Collector",
        "context": "Purchased a small work after studio visit.",
        "city_location": "Detroit, MI",
        "preferred_contact_method": "Text",
        "email": "marcus@example.com",
        "phone_number": "313-555-0198",
        "website": "",
        "instagram": "@marcushillhome",
        "last_meaningful_touchpoint": "Checked in after delivery and framing.",
        "follow_up_date": "2026-05-08",
        "notes": "Responds quickly. Likes work with quieter palettes.",
        "created_at": "2026-04-24T18:30:00+00:00",
        "updated_at": "2026-04-24T18:30:00+00:00",
    },
]


def seed_contacts() -> None:
    with get_db() as connection:
        row = connection.execute("SELECT COUNT(*) AS count FROM contacts").fetchone()
        if row["count"] > 0:
            return

        for contact in DEMO_CONTACTS:
            connection.execute(
                """
                INSERT INTO contacts (
                    id, name, relationship_type, context, city_location,
                    preferred_contact_method, email, phone_number, website, instagram,
                    last_meaningful_touchpoint, follow_up_date, notes, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    contact["id"],
                    contact["name"],
                    contact["relationship_type"],
                    contact["context"],
                    contact["city_location"],
                    contact["preferred_contact_method"],
                    contact["email"],
                    contact["phone_number"],
                    contact["website"],
                    contact["instagram"],
                    contact["last_meaningful_touchpoint"],
                    contact["follow_up_date"],
                    contact["notes"],
                    contact["created_at"],
                    contact["updated_at"],
                ),
            )

        connection.commit()
