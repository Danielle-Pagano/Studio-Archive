from fastapi import APIRouter, HTTPException, status

from ...schemas.artworks import (
    ArtworkCreate,
    ArtworkRead,
    ArtworkUpdate,
    GenerateInventoryIdRequest,
    GenerateInventoryIdResponse,
)
from ...services import artworks as artwork_service


router = APIRouter(prefix="/api/artworks", tags=["artworks"])


@router.get("", response_model=list[ArtworkRead])
def list_artworks() -> list[ArtworkRead]:
    return artwork_service.list_artworks()


@router.post("", response_model=ArtworkRead, status_code=status.HTTP_201_CREATED)
def create_artwork(payload: ArtworkCreate) -> ArtworkRead:
    try:
        return artwork_service.create_artwork(payload)
    except artwork_service.DuplicateInventoryNumberError as error:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(error)) from error


@router.get("/{artwork_id}", response_model=ArtworkRead)
def get_artwork(artwork_id: str) -> ArtworkRead:
    artwork = artwork_service.get_artwork(artwork_id)
    if artwork is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Artwork not found.")
    return artwork


@router.put("/{artwork_id}", response_model=ArtworkRead)
def update_artwork(artwork_id: str, payload: ArtworkUpdate) -> ArtworkRead:
    try:
        artwork = artwork_service.update_artwork(artwork_id, payload)
    except artwork_service.DuplicateInventoryNumberError as error:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(error)) from error

    if artwork is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Artwork not found.")

    return artwork


@router.delete("/{artwork_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_artwork(artwork_id: str) -> None:
    was_deleted = artwork_service.delete_artwork(artwork_id)
    if not was_deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Artwork not found.")


@router.post("/generate-inventory-id", response_model=GenerateInventoryIdResponse)
def generate_inventory_id(
    payload: GenerateInventoryIdRequest,
) -> GenerateInventoryIdResponse:
    inventory_number = artwork_service.generate_inventory_number(
        year=payload.year,
        exclude_artwork_id=payload.excludeArtworkId,
    )
    return GenerateInventoryIdResponse(inventoryNumber=inventory_number)
