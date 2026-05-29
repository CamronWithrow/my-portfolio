from pydantic import BaseModel, EmailStr, field_validator


class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    message: str

    @field_validator("name", "message")
    @classmethod
    def not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Field must not be blank")
        return v.strip()


class ContactResponse(BaseModel):
    message: str


class PageViewRequest(BaseModel):
    path: str
    referrer: str | None = None


class PageViewSummaryItem(BaseModel):
    path: str
    views: int
