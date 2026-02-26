"""
Authentication Router.
Endpoints for user registration and login.
"""
import uuid
from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr

from services.database import get_db
from services.auth import verify_password, get_password_hash, create_access_token

router = APIRouter()

class UserCreate(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str

@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(user: UserCreate):
    """Register a new user and return a JWT token."""
    async with get_db() as db:
        # Check if email already exists
        async with db.execute("SELECT id FROM users WHERE email = ?", (user.email,)) as cursor:
            existing_user = await cursor.fetchone()
            if existing_user:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already registered"
                )
                
        # Create new user
        user_id = str(uuid.uuid4())
        hashed_password = get_password_hash(user.password)
        
        await db.execute(
            "INSERT INTO users (id, email, hashed_password) VALUES (?, ?, ?)",
            (user_id, user.email, hashed_password)
        )
        await db.commit()
        
    # Generate token
    access_token = create_access_token(data={"sub": user_id})
    return {"access_token": access_token, "token_type": "bearer"}


@router.post("/login", response_model=TokenResponse)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    Authenticate a user and return a JWT token.
    Note: Uses OAuth2PasswordRequestForm which expects 'username' (we use email) and 'password' in form data, not JSON.
    """
    async with get_db() as db:
        async with db.execute("SELECT id, hashed_password FROM users WHERE email = ?", (form_data.username,)) as cursor:
            user = await cursor.fetchone()
            if not user or not verify_password(form_data.password, user["hashed_password"]):
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Incorrect email or password",
                    headers={"WWW-Authenticate": "Bearer"},
                )
                
    # Generate token
    access_token = create_access_token(data={"sub": user["id"]})
    return {"access_token": access_token, "token_type": "bearer"}
