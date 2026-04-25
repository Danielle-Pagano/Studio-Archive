import uuid
from datetime import UTC, datetime

from ..core.database import get_db
from ..schemas.contacts import ContactCreate, ContactRead, ContactUpdate


def row_to_contact(row) -> ContactRead:
    return ContactRead(
        id=row["id"],
        name=row["name"],
        relationshipType=row["relationship_type"],
        context=row["context"],
        cityLocation=row["city_location"],
        preferredContactMethod=row["preferred_contact_method"],
        email=row["email"],
        phoneNumber=row["phone_number"],
        website=row["website"],
        instagram=row["instagram"],
        lastMeaningfulTouchpoint=row["last_meaningful_touchpoint"],
        followUpDate=row["follow_up_date"],
        notes=row["notes"],
        createdAt=datetime.fromisoformat(row["created_at"]),
        updatedAt=datetime.fromisoformat(row["updated_at"]),
    )


def list_contacts() -> list[ContactRead]:
    with get_db() as connection:
        rows = connection.execute(
            "SELECT * FROM contacts ORDER BY datetime(created_at) DESC"
        ).fetchall()
    return [row_to_contact(row) for row in rows]


def get_contact(contact_id: str) -> ContactRead | None:
    with get_db() as connection:
        row = connection.execute(
            "SELECT * FROM contacts WHERE id = ?",
            (contact_id,),
        ).fetchone()
    return row_to_contact(row) if row else None


def create_contact(payload: ContactCreate) -> ContactRead:
    contact_id = f"contact-{uuid.uuid4().hex[:12]}"
    timestamp = datetime.now(UTC).isoformat()

    with get_db() as connection:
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
                contact_id,
                payload.name,
                payload.relationshipType,
                payload.context,
                payload.cityLocation,
                payload.preferredContactMethod,
                payload.email,
                payload.phoneNumber,
                payload.website,
                payload.instagram,
                payload.lastMeaningfulTouchpoint,
                payload.followUpDate,
                payload.notes,
                timestamp,
                timestamp,
            ),
        )
        connection.commit()

    contact = get_contact(contact_id)
    assert contact is not None
    return contact


def update_contact(contact_id: str, payload: ContactUpdate) -> ContactRead | None:
    existing = get_contact(contact_id)
    if existing is None:
        return None

    timestamp = datetime.now(UTC).isoformat()

    with get_db() as connection:
        connection.execute(
            """
            UPDATE contacts
            SET name = ?, relationship_type = ?, context = ?, city_location = ?,
                preferred_contact_method = ?, email = ?, phone_number = ?, website = ?,
                instagram = ?, last_meaningful_touchpoint = ?, follow_up_date = ?,
                notes = ?, updated_at = ?
            WHERE id = ?
            """,
            (
                payload.name,
                payload.relationshipType,
                payload.context,
                payload.cityLocation,
                payload.preferredContactMethod,
                payload.email,
                payload.phoneNumber,
                payload.website,
                payload.instagram,
                payload.lastMeaningfulTouchpoint,
                payload.followUpDate,
                payload.notes,
                timestamp,
                contact_id,
            ),
        )
        connection.commit()

    return get_contact(contact_id)


def delete_contact(contact_id: str) -> bool:
    with get_db() as connection:
        cursor = connection.execute("DELETE FROM contacts WHERE id = ?", (contact_id,))
        connection.commit()
    return cursor.rowcount > 0
