from datetime import datetime

from pydantic import BaseModel, Field


class ArtworkBase(BaseModel):
    inventoryNumber: str | None = None
    title: str
    image: str = ""
    year: int
    medium: str
    dimensions: str = ""
    price: str = ""
    status: str
    series: str = ""
    currentLocation: str = ""
    description: str = ""
    notes: str = ""
    tags: list[str] = Field(default_factory=list)


class ArtworkCreate(ArtworkBase):
    pass


class ArtworkUpdate(ArtworkBase):
    pass


class ArtworkRead(ArtworkBase):
    id: str
    inventoryNumber: str
    createdAt: datetime
    updatedAt: datetime


class GenerateInventoryIdRequest(BaseModel):
    year: int
    excludeArtworkId: str | None = None


class GenerateInventoryIdResponse(BaseModel):
    inventoryNumber: str
