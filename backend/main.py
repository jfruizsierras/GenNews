from datetime import datetime, timedelta
from typing import List, Optional
from bson import ObjectId
from fastapi import Body, Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from dotenv import load_dotenv
import os

from models import UserLogin, UserRegister
from auth import (
    hash_password, 
    create_token, 
    get_current_user, 
    get_current_user_required,
    authenticate_user,
    user_exists
)

app = FastAPI()

# Configuración CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

load_dotenv()
MONGO_URI = os.getenv("MONGODB_URI")


client = MongoClient(MONGO_URI)
db = client["tfg_db"]
articles = db["articles"]
users = db["users"]


@app.post("/register")
async def register(user_data: UserRegister):
    if user_exists(email=user_data.email):
        raise HTTPException(status_code=400, detail="El email ya existe")

    if user_exists(username=user_data.username):
        raise HTTPException(status_code=400, detail="El nombre de usuario ya existe")

    hashed_password = hash_password(user_data.password)
    user_doc = {
        "username": user_data.username,
        "email": user_data.email,
        "password": hashed_password,
        "subscribed_categories": []
    }
    users.insert_one(user_doc)
    
    token = create_token(user_data.username)
    return {"access_token": token, "token_type": "bearer"}

@app.post("/login")
async def login(user_data: UserLogin):
    user = authenticate_user(user_data.username, user_data.password)
    
    if not user:
        raise HTTPException(status_code=401, detail="Credenciales inválidas")

    token = create_token(user_data.username)
    return {"access_token": token, "token_type": "bearer"}

@app.get("/user")
async def get_profile(current_user: dict = Depends(get_current_user)):
    if not current_user:
        return None
    return {
        "username": current_user["username"],
        "email": current_user["email"],
        "subscribed_categories": current_user.get("subscribed_categories", [])
    }

@app.put("/user/subscriptions")
async def update_subscriptions(
    categories: List[str] = Body(...),
    current_user: dict = Depends(get_current_user_required)
):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    users.update_one(
        {"username": current_user["username"]},
        {"$set": {"subscribed_categories": categories}}
    )
    
    return {"message": "Subscriptions updated"}

@app.get("/articles")
async def get_articles(
    query: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    language: Optional[str] = Query(None),
    start_date: Optional[datetime] = Query(None),
    end_date: Optional[datetime] = Query(None),
    limit: int = Query(20, le=100),
    skip: int = Query(0, ge=0)
):
    # Construir filtros
    filters = {}
    
    if category:
        filters["category"] = category
    
    if language:
        filters["language"] = language

    if query:
        filters["body"] = {"$regex": query, "$options": "i"}

    if start_date or end_date:
        date_filter = {}
        if start_date:
            date_filter["$gte"] = start_date
        if end_date:
            date_filter["$lt"] = end_date + timedelta(days=1)
        filters["created_at"] = date_filter
    
    filtered_articles = articles.find(filters).sort("created_at", -1).skip(skip).limit(limit)

    # Convertir ObjectId a string para serialización JSON
    result = []
    for article in filtered_articles:
        article["_id"] = str(article["_id"])
        result.append(article)
    
    return result

    
@app.get("/articles/{article_id}")
async def get_article(article_id: str):
    if not ObjectId.is_valid(article_id):
        raise HTTPException(status_code=400, detail="Invalid article ID")
    
    article = articles.find_one({"_id": ObjectId(article_id)})
    
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    
    article["_id"] = str(article["_id"])

    return article

@app.get("/categories")
async def get_categories():
    categories = articles.distinct("category")
    return {"categories": categories}

@app.get("/languages")
async def get_languages():
    languages = articles.distinct("language")
    return {"languages": languages}

# uvicorn main:app --reload --host 0.0.0.0 --port 8000
# uvicorn main:app --host 0.0.0.0 --port 8000