from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import PageView
from ..schemas import PageViewRequest, PageViewSummaryItem

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.post("/pageview", status_code=204)
async def record_pageview(payload: PageViewRequest, db: Session = Depends(get_db)):
    db.add(PageView(path=payload.path, referrer=payload.referrer))
    db.commit()


@router.get("/summary", response_model=list[PageViewSummaryItem])
def get_summary(db: Session = Depends(get_db)):
    rows = (
        db.query(PageView.path, func.count(PageView.id).label("views"))
        .group_by(PageView.path)
        .order_by(func.count(PageView.id).desc())
        .all()
    )
    return [PageViewSummaryItem(path=row.path, views=row.views) for row in rows]
