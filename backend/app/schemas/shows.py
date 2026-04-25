from datetime import datetime

from pydantic import BaseModel, Field


class SubmittedArtworkRead(BaseModel):
    id: str
    title: str
    inventoryNumber: str


class ShowBase(BaseModel):
    showTitle: str
    venue: str
    cityState: str
    deadline: str
    entryFee: str = ""
    status: str
    submittedArtworkIds: list[str] = Field(default_factory=list)
    contactPerson: str = ""


class ShowCreate(ShowBase):
    pass


class ShowUpdate(ShowBase):
    pass


class ShowRead(ShowBase):
    id: str
    submittedArtworks: list[SubmittedArtworkRead]
    createdAt: datetime
    updatedAt: datetime
