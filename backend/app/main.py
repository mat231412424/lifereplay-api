from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import auth, sync, timeline, scores, insights, patterns, goals, simulations, exports, subscriptions

app = FastAPI(
    title="LifeReplay API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/v1/auth", tags=["Auth"])
app.include_router(sync.router, prefix="/v1", tags=["Sync"])
app.include_router(timeline.router, prefix="/v1/timeline", tags=["Timeline"])
app.include_router(scores.router, prefix="/v1/scores", tags=["Scores"])
app.include_router(insights.router, prefix="/v1/insights", tags=["Insights"])
app.include_router(patterns.router, prefix="/v1/patterns", tags=["Patterns"])
app.include_router(goals.router, prefix="/v1/goals", tags=["Goals"])
app.include_router(simulations.router, prefix="/v1/simulate", tags=["Simulation"])
app.include_router(exports.router, prefix="/v1/export", tags=["Export"])
app.include_router(subscriptions.router, prefix="/v1/subscription", tags=["Subscription"])


@app.get("/health")
async def health():
    return {"status": "ok", "version": "1.0.0"}
