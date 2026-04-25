from fastapi import APIRouter, HTTPException, status

from ...schemas.contacts import ContactCreate, ContactRead, ContactUpdate
from ...services import contacts as contact_service


router = APIRouter(prefix="/api/contacts", tags=["contacts"])


@router.get("", response_model=list[ContactRead])
def list_contacts() -> list[ContactRead]:
    return contact_service.list_contacts()


@router.post("", response_model=ContactRead, status_code=status.HTTP_201_CREATED)
def create_contact(payload: ContactCreate) -> ContactRead:
    return contact_service.create_contact(payload)


@router.get("/{contact_id}", response_model=ContactRead)
def get_contact(contact_id: str) -> ContactRead:
    contact = contact_service.get_contact(contact_id)
    if contact is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found.")
    return contact


@router.put("/{contact_id}", response_model=ContactRead)
def update_contact(contact_id: str, payload: ContactUpdate) -> ContactRead:
    contact = contact_service.update_contact(contact_id, payload)
    if contact is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found.")
    return contact


@router.delete("/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact(contact_id: str) -> None:
    was_deleted = contact_service.delete_contact(contact_id)
    if not was_deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found.")
