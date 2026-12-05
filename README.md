# techyarjun

Personal portfolio and project platform, hosted on a VPS.

- **Backend:** FastAPI (Python), in `backend/`
- **Frontend:** React with Vite, in `frontend/`
- **Database:** PostgreSQL
- **Server:** nginx serves the frontend and forwards `/api` to FastAPI, with HTTPS via Let's Encrypt

## Run locally

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # then edit DATABASE_URL
uvicorn app.main:app --reload --port 8000
```

Check it: http://127.0.0.1:8000/api/health

Run tests with `pytest` from the `backend/` folder.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Requests to `/api` are forwarded to the backend on port 8000.

## Deploy

See `deploy/`:

- `nginx-techyarjun.conf`: nginx site for the domain
- `techyarjun-api.service`: systemd service for the backend

Build the frontend with `npm run build`, then copy the contents of `frontend/dist` to `/var/www/techyarjun/frontend` on the server.

## Secrets

Never commit `.env` files. Commit only `.env.example`, with placeholder values.
