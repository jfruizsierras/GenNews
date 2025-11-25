from datetime import datetime, timedelta, timezone
from typing import Optional
from fastapi import HTTPException, Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from passlib.context import CryptContext
from jose import JWTError, jwt
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()
SECRET_KEY = os.getenv("SECRET_KEY", "jwt-secret")
MONGO_URI = os.getenv("MONGODB_URI")

client = MongoClient(MONGO_URI)
db = client["tfg_db"]
users = db["users"]

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")
security = HTTPBearer(auto_error=False)

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_token(username: str) -> str:
    data = {
        "sub": username, 
        "exp": datetime.now(timezone.utc) + timedelta(hours=24)
    }
    return jwt.encode(data, SECRET_KEY, algorithm="HS256")

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Optional[dict]:
    """
    Obtiene el usuario actual desde el token JWT
    Retorna None si no está autenticado o el token es inválido
    """
    if not credentials:
        return None
    
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        username = payload.get("sub")
        
        if username is None:
            return None
            
        user = users.find_one({"username": username})
        return user
    except JWTError:
        return None
    except Exception:
        return None

def get_current_user_required(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    """
    Igual que get_current_user pero lanza excepción si no está autenticado
    Para endpoints que requieren autenticación obligatoria
    """
    if not credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        username = payload.get("sub")
        
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
            
        user = users.find_one({"username": username})
        
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
            
        return user
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=401, detail="Authentication failed")

def authenticate_user(username: str, password: str) -> Optional[dict]:
    user = users.find_one({"username": username})
    
    if not user:
        return None
        
    if not verify_password(password, user["password"]):
        return None
        
    return user

def user_exists(username: str = None, email: str = None) -> bool:
    query = {}
    if username:
        query["username"] = username
    if email:
        query["email"] = email
        
    return users.find_one(query) is not None