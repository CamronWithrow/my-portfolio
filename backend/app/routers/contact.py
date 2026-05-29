import os
import aiosmtplib
from email.message import EmailMessage
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import ContactSubmission
from ..schemas import ContactRequest, ContactResponse

router = APIRouter(prefix="/contact", tags=["contact"])


async def _send_email(submission: ContactSubmission) -> None:
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    email_to = os.getenv("EMAIL_TO")

    if not all([smtp_host, smtp_user, smtp_password, email_to]):
        return

    msg = EmailMessage()
    msg["Subject"] = f"Portfolio contact from {submission.name}"
    msg["From"] = smtp_user
    msg["To"] = email_to
    msg.set_content(
        f"Name: {submission.name}\nEmail: {submission.email}\n\n{submission.message}"
    )

    await aiosmtplib.send(
        msg,
        hostname=smtp_host,
        port=smtp_port,
        username=smtp_user,
        password=smtp_password,
        start_tls=True,
    )


@router.post("", status_code=status.HTTP_201_CREATED, response_model=ContactResponse)
async def submit_contact(payload: ContactRequest, db: Session = Depends(get_db)):
    submission = ContactSubmission(
        name=payload.name,
        email=payload.email,
        message=payload.message,
    )
    db.add(submission)
    db.commit()
    db.refresh(submission)

    try:
        await _send_email(submission)
    except Exception:
        pass  # email failure never blocks the response

    return ContactResponse(message="Received, thanks!")
