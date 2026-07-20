from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Post Management API")

# Allow cross-origin requests from frontend (dev)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Post(BaseModel):
    id: int
    title: str
    body: str

class PostCreate(BaseModel):
    title: str
    body: str

# In-memory storage
_posts: List[Post] = []
_next_id = 1


@app.get("/posts", response_model=List[Post])
def get_posts():
    return _posts


@app.post("/posts", status_code=201, response_model=Post)
def create_post(p: PostCreate):
    global _next_id
    post = Post(id=_next_id, title=p.title, body=p.body)
    _next_id += 1
    _posts.append(post)
    return post


@app.delete("/posts/{post_id}", status_code=204)
def delete_post(post_id: int):
    idx = next((i for i, it in enumerate(_posts) if it.id == post_id), None)
    if idx is None:
        raise HTTPException(status_code=404, detail="Post not found")
    _posts.pop(idx)
    return None
