import logging
import uuid
from datetime import UTC, datetime

from ..core.database import get_db
from ..schemas.shows import ShowCreate, ShowRead, ShowUpdate, SubmittedArtworkRead


logger = logging.getLogger(__name__)


class InvalidArtworkReferenceError(Exception):
    pass


def normalize_artwork_ids(submitted_artwork_ids: list[str] | None) -> list[str]:
    if not submitted_artwork_ids:
        return []
    return list(dict.fromkeys(submitted_artwork_ids))


def get_existing_artwork_map(artwork_ids: list[str]) -> tuple[dict[str, SubmittedArtworkRead], list[str]]:
    normalized_ids = normalize_artwork_ids(artwork_ids)
    if not normalized_ids:
        return {}, []

    placeholders = ",".join("?" for _ in normalized_ids)
    with get_db() as connection:
        rows = connection.execute(
            f"""
            SELECT id, title, inventory_number
            FROM artworks
            WHERE id IN ({placeholders})
            """,
            normalized_ids,
        ).fetchall()

    artwork_map = {
        row["id"]: SubmittedArtworkRead(
            id=row["id"],
            title=row["title"],
            inventoryNumber=row["inventory_number"],
        )
        for row in rows
    }

    missing_ids = [artwork_id for artwork_id in normalized_ids if artwork_id not in artwork_map]
    return artwork_map, missing_ids


def get_existing_artworks(
    artwork_ids: list[str],
    *,
    raise_on_missing: bool = True,
) -> list[SubmittedArtworkRead]:
    normalized_ids = normalize_artwork_ids(artwork_ids)
    artwork_map, missing_ids = get_existing_artwork_map(normalized_ids)

    if missing_ids and raise_on_missing:
        raise InvalidArtworkReferenceError(
            f"Invalid submitted artwork IDs: {', '.join(missing_ids)}"
        )

    return [artwork_map[artwork_id] for artwork_id in normalized_ids if artwork_id in artwork_map]


def resolve_show_artworks_for_read(show_id: str) -> tuple[list[str], list[SubmittedArtworkRead]]:
    submitted_artwork_ids = get_show_artwork_ids(show_id)
    artwork_map, missing_ids = get_existing_artwork_map(submitted_artwork_ids)

    if missing_ids:
        logger.warning(
            "Show %s contains missing artwork references: %s",
            show_id,
            ", ".join(missing_ids),
        )

    valid_artwork_ids = [artwork_id for artwork_id in submitted_artwork_ids if artwork_id in artwork_map]
    submitted_artworks = [artwork_map[artwork_id] for artwork_id in valid_artwork_ids]
    return valid_artwork_ids, submitted_artworks


def get_show_artwork_ids(show_id: str) -> list[str]:
    with get_db() as connection:
        rows = connection.execute(
            """
            SELECT artwork_id
            FROM show_artworks
            WHERE show_id = ?
            ORDER BY rowid ASC
            """,
            (show_id,),
        ).fetchall()

    return [row["artwork_id"] for row in rows]


def row_to_show(row) -> ShowRead:
    submitted_artwork_ids, submitted_artworks = resolve_show_artworks_for_read(row["id"])

    return ShowRead(
        id=row["id"],
        showTitle=row["show_title"],
        venue=row["venue"],
        cityState=row["city_state"],
        deadline=row["deadline"],
        entryFee=row["entry_fee"],
        status=row["status"],
        submittedArtworkIds=submitted_artwork_ids,
        submittedArtworks=submitted_artworks,
        contactPerson=row["contact_person"],
        createdAt=datetime.fromisoformat(row["created_at"]),
        updatedAt=datetime.fromisoformat(row["updated_at"]),
    )


def replace_show_artworks(show_id: str, submitted_artwork_ids: list[str]) -> None:
    normalized_ids = normalize_artwork_ids(submitted_artwork_ids)
    get_existing_artworks(normalized_ids)

    with get_db() as connection:
        connection.execute("DELETE FROM show_artworks WHERE show_id = ?", (show_id,))
        for artwork_id in normalized_ids:
            connection.execute(
                "INSERT INTO show_artworks (show_id, artwork_id) VALUES (?, ?)",
                (show_id, artwork_id),
            )
        connection.commit()


def list_shows() -> list[ShowRead]:
    with get_db() as connection:
        rows = connection.execute(
            "SELECT * FROM shows ORDER BY datetime(created_at) DESC"
        ).fetchall()
    return [row_to_show(row) for row in rows]


def get_show(show_id: str) -> ShowRead | None:
    with get_db() as connection:
        row = connection.execute("SELECT * FROM shows WHERE id = ?", (show_id,)).fetchone()
    return row_to_show(row) if row else None


def create_show(payload: ShowCreate) -> ShowRead:
    show_id = f"show-{uuid.uuid4().hex[:12]}"
    timestamp = datetime.now(UTC).isoformat()
    submitted_artwork_ids = normalize_artwork_ids(payload.submittedArtworkIds)
    get_existing_artworks(submitted_artwork_ids)

    with get_db() as connection:
        connection.execute(
            """
            INSERT INTO shows (
                id, show_title, venue, city_state, deadline, entry_fee,
                status, contact_person, created_at, updated_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                show_id,
                payload.showTitle,
                payload.venue,
                payload.cityState,
                payload.deadline,
                payload.entryFee,
                payload.status,
                payload.contactPerson,
                timestamp,
                timestamp,
            ),
        )
        for artwork_id in submitted_artwork_ids:
            connection.execute(
                "INSERT INTO show_artworks (show_id, artwork_id) VALUES (?, ?)",
                (show_id, artwork_id),
            )
        connection.commit()

    show = get_show(show_id)
    assert show is not None
    return show


def update_show(show_id: str, payload: ShowUpdate) -> ShowRead | None:
    existing = get_show(show_id)
    if existing is None:
        return None

    timestamp = datetime.now(UTC).isoformat()
    submitted_artwork_ids = normalize_artwork_ids(payload.submittedArtworkIds)
    get_existing_artworks(submitted_artwork_ids)

    with get_db() as connection:
        connection.execute(
            """
            UPDATE shows
            SET show_title = ?, venue = ?, city_state = ?, deadline = ?,
                entry_fee = ?, status = ?, contact_person = ?, updated_at = ?
            WHERE id = ?
            """,
            (
                payload.showTitle,
                payload.venue,
                payload.cityState,
                payload.deadline,
                payload.entryFee,
                payload.status,
                payload.contactPerson,
                timestamp,
                show_id,
            ),
        )
        connection.execute("DELETE FROM show_artworks WHERE show_id = ?", (show_id,))
        for artwork_id in submitted_artwork_ids:
            connection.execute(
                "INSERT INTO show_artworks (show_id, artwork_id) VALUES (?, ?)",
                (show_id, artwork_id),
            )
        connection.commit()

    return get_show(show_id)


def delete_show(show_id: str) -> bool:
    with get_db() as connection:
        connection.execute("DELETE FROM show_artworks WHERE show_id = ?", (show_id,))
        cursor = connection.execute("DELETE FROM shows WHERE id = ?", (show_id,))
        connection.commit()
    return cursor.rowcount > 0
