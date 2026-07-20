.PHONY: backend frontend dev

backend:
	cd backend && python3 -m venv .venv || true && . .venv/bin/activate && pip install -r requirements.txt && uvicorn main:app --reload --port 8000

frontend:
	cd frontend && npm install && npm run dev

dev:
	@echo "Starting backend and frontend servers..."
	@echo "Run in two separate terminals:"
	@echo ""
	@echo "Terminal 1: make backend"
	@echo "Terminal 2: make frontend"
	@echo ""
	@echo "Then open http://localhost:5173 in your browser"

