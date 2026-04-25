import json
import re
import uuid
from datetime import UTC, datetime

from ..core.config import ARTIST_PROFILE
from ..core.database import get_db
from ..schemas.artworks import ArtworkCreate, ArtworkRead, ArtworkUpdate


class DuplicateInventoryNumberError(Exception):
    pass


def get_artist_initials() -> str:
    return f"{ARTIST_PROFILE['firstName'][0]}{ARTIST_PROFILE['lastName'][0]}".upper()


def row_to_artwork(row) -> ArtworkRead:
    return ArtworkRead(
        id=row["id"],
        inventoryNumber=row["inventory_number"],
        title=row["title"],
        image=row["image"],
        year=row["year"],
        medium=row["medium"],
        dimensions=row["dimensions"],
        price=row["price"],
        status=row["status"],
        series=row["series"],
        currentLocation=row["current_location"],
        description=row["description"],
        notes=row["notes"],
        tags=json.loads(row["tags"]),
        createdAt=datetime.fromisoformat(row["created_at"]),
        updatedAt=datetime.fromisoformat(row["updated_at"]),
    )


def list_artworks() -> list[ArtworkRead]:
    with get_db() as connection:
        rows = connection.execute(
            "SELECT * FROM artworks ORDER BY datetime(created_at) DESC"
        ).fetchall()
    return [row_to_artwork(row) for row in rows]


def get_artwork(artwork_id: str) -> ArtworkRead | None:
    with get_db() as connection:
        row = connection.execute(
            "SELECT * FROM artworks WHERE id = ?",
            (artwork_id,),
        ).fetchone()
    return row_to_artwork(row) if row else None


def inventory_number_exists(inventory_number: str, exclude_artwork_id: str | None = None) -> bool:
    normalized = inventory_number.strip().upper()
    query = "SELECT 1 FROM artworks WHERE upper(inventory_number) = ?"
    params: list[str] = [normalized]

    if exclude_artwork_id:
        query += " AND id != ?"
        params.append(exclude_artwork_id)

    with get_db() as connection:
        row = connection.execute(query, params).fetchone()
    return row is not None


def generate_inventory_number(year: int, exclude_artwork_id: str | None = None) -> str:
    initials = get_artist_initials()
    prefix = f"{initials}-{year}-"
    pattern = re.compile(rf"^{re.escape(prefix)}(\d{{3}})$")

    with get_db() as connection:
        rows = connection.execute(
            "SELECT id, inventory_number FROM artworks WHERE inventory_number LIKE ?",
            (f"{prefix}%",),
        ).fetchall()

    sequences: list[int] = []
    for row in rows:
        if exclude_artwork_id and row["id"] == exclude_artwork_id:
            continue
        match = pattern.match(row["inventory_number"])
        if match:
            sequences.append(int(match.group(1)))

    next_sequence = max(sequences, default=0) + 1
    return f"{prefix}{next_sequence:03d}"


def resolve_inventory_number(
    year: int,
    inventory_number: str | None,
    exclude_artwork_id: str | None = None,
) -> str:
    if inventory_number and inventory_number.strip():
        normalized = inventory_number.strip().upper()
        if inventory_number_exists(normalized, exclude_artwork_id=exclude_artwork_id):
            raise DuplicateInventoryNumberError("Inventory number already exists.")
        return normalized

    generated = generate_inventory_number(year, exclude_artwork_id=exclude_artwork_id)
    if inventory_number_exists(generated, exclude_artwork_id=exclude_artwork_id):
        raise DuplicateInventoryNumberError("Inventory number already exists.")
    return generated


def create_artwork(payload: ArtworkCreate) -> ArtworkRead:
    artwork_id = f"art-{uuid.uuid4().hex[:12]}"
    timestamp = datetime.now(UTC).isoformat()
    inventory_number = resolve_inventory_number(payload.year, payload.inventoryNumber)

    with get_db() as connection:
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
                artwork_id,
                inventory_number,
                payload.title,
                payload.image,
                payload.year,
                payload.medium,
                payload.dimensions,
                payload.price,
                payload.status,
                payload.series,
                payload.currentLocation,
                payload.description,
                payload.notes,
                json.dumps(payload.tags),
                timestamp,
                timestamp,
            ),
        )
        connection.commit()

    artwork = get_artwork(artwork_id)
    assert artwork is not None
    return artwork


def update_artwork(artwork_id: str, payload: ArtworkUpdate) -> ArtworkRead | None:
    existing = get_artwork(artwork_id)
    if existing is None:
        return None

    timestamp = datetime.now(UTC).isoformat()
    inventory_number = resolve_inventory_number(
        payload.year,
        payload.inventoryNumber,
        exclude_artwork_id=artwork_id,
    )

    with get_db() as connection:
        connection.execute(
            """
            UPDATE artworks
            SET inventory_number = ?, title = ?, image = ?, year = ?, medium = ?,
                dimensions = ?, price = ?, status = ?, series = ?, current_location = ?,
                description = ?, notes = ?, tags = ?, updated_at = ?
            WHERE id = ?
            """,
            (
                inventory_number,
                payload.title,
                payload.image,
                payload.year,
                payload.medium,
                payload.dimensions,
                payload.price,
                payload.status,
                payload.series,
                payload.currentLocation,
                payload.description,
                payload.notes,
                json.dumps(payload.tags),
                timestamp,
                artwork_id,
            ),
        )
        connection.commit()

    return get_artwork(artwork_id)


def delete_artwork(artwork_id: str) -> bool:
    with get_db() as connection:
        cursor = connection.execute("DELETE FROM artworks WHERE id = ?", (artwork_id,))
        connection.commit()
    return cursor.rowcount > 0
