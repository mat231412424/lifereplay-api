from fastapi import APIRouter, Depends

from app.middleware.auth import get_current_user

router = APIRouter()


@router.get("")
async def get_subscription(user: dict = Depends(get_current_user)):
    return {
        "plan": "free",
        "status": "active",
        "trial_ends_at": None,
        "current_period_end": None,
        "is_canceled": False,
    }


@router.post("/create-checkout")
async def create_checkout(user: dict = Depends(get_current_user)):
    return {
        "url": "https://checkout.stripe.com/pay/...",
        "status": "pending",
    }


@router.post("/webhook")
async def stripe_webhook():
    return {"received": True}
