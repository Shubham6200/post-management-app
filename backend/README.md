# Backend (FastAPI)

Run the API (requires Python 3.8+).

Install dependencies:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Start server:

```bash
uvicorn main:app --reload --port 8000
```

API endpoints:
- `GET /posts` — returns all posts
- `POST /posts` — create a post (JSON body: `{ "title": "...", "body": "..." }`)
- `DELETE /posts/{id}` — delete a post

Notes: this uses in-memory storage; restarting the server clears posts.
