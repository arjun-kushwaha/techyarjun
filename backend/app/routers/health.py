from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, str]:
    """Simple check used by monitoring and by the frontend to confirm the API is up."""
    return {"status": "ok"}
