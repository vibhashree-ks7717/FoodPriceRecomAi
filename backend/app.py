from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from aggregator import search_all

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/search")
def search(food: str):
    results = search_all(food)
    return {"results": results}