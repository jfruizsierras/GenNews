from pydantic import BaseModel
from typing import List
from datetime import datetime

class Article(BaseModel):
    title: str
    summary: str
    body: str
    urls: List[str] = []
    language: str
    category: str
    created_at: datetime

class User(BaseModel):
    username: str
    email: str
    password: str
    subscribed_categories: List[str] = []

class UserLogin(BaseModel):
    username: str
    password: str

class UserRegister(BaseModel):
    username: str
    email: str
    password: str

class UserProfile(BaseModel):
    username: str
    email: str
    subscribed_categories: List[str] = []

