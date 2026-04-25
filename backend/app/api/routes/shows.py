from fastapi import APIRouter, HTTPException, status

from ...schemas.shows import ShowCreate, ShowRead, ShowUpdate
from ...services import shows as show_service


router = APIRouter(prefix="/api/shows", tags=["shows"])


@router.get("", response_model=list[ShowRead])
def list_shows() -> list[ShowRead]:
    return show_service.list_shows()


@router.post("", response_model=ShowRead, status_code=status.HTTP_201_CREATED)
def create_show(payload: ShowCreate) -> ShowRead:
    try:
        return show_service.create_show(payload)
    except show_service.InvalidArtworkReferenceError as error:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(error)) from error


@router.get("/{show_id}", response_model=ShowRead)
def get_show(show_id: str) -> ShowRead:
    show = show_service.get_show(show_id)
    if show is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Show not found.")
    return show


@router.put("/{show_id}", response_model=ShowRead)
def update_show(show_id: str, payload: ShowUpdate) -> ShowRead:
    try:
        show = show_service.update_show(show_id, payload)
    except show_service.InvalidArtworkReferenceError as error:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(error)) from error

    if show is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Show not found.")

    return show


@router.delete("/{show_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_show(show_id: str) -> None:
    was_deleted = show_service.delete_show(show_id)
    if not was_deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Show not found.")
