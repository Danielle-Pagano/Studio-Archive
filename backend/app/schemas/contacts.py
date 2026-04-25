from datetime import datetime

from pydantic import BaseModel, Field


class ContactBase(BaseModel):
    name: str = Field(min_length=1)
    relationshipType: str = Field(min_length=1)
    context: str = ""
    cityLocation: str = ""
    preferredContactMethod: str = ""
    email: str = ""
    phoneNumber: str = ""
    website: str = ""
    instagram: str = ""
    lastMeaningfulTouchpoint: str = ""
    followUpDate: str = ""
    notes: str = ""


class ContactCreate(ContactBase):
    pass


class ContactUpdate(ContactBase):
    pass


class ContactRead(ContactBase):
    id: str
    createdAt: datetime
    updatedAt: datetime
