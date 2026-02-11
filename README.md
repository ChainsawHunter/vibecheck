## Vibecheck Task App

A small full-stack task-tracking app built with:

- **Backend**: Node.js, Express, Prisma, SQLite
- **Frontend**: React + TypeScript (Vite)

### Prerequisites

- Node.js 18+ and npm

### Backend setup

From the `backend` folder:

```bash
cd backend
npm install          # already done once, run again if needed
npx prisma migrate dev --name init   # applies DB schema to dev.db
npm run build        # type-check and compile TypeScript
npm run start        # start API server on http://localhost:4000
```

The API exposes:

- `GET /health` – simple health check
- `GET /api/tasks` – list tasks
- `POST /api/tasks` – create a task
- `PUT /api/tasks/:id` – update a task
- `DELETE /api/tasks/:id` – delete a task

### Frontend setup

From the `frontend` folder:

```bash
cd frontend
npm install          # already done once, run again if needed
```

Create a `.env` file in `frontend` to point at the backend API (optional, there is a default):

```bash
VITE_API_URL=http://localhost:4000/api
```

Run the dev server:

```bash
npm run dev
```

Then open the printed URL (by default `http://localhost:5173`) in your browser.

### Development notes

- Backend CORS is configured to allow `http://localhost:5173`.
- Tasks have fields: `title`, optional `description`, `status` (`todo`, `in_progress`, `done`), `createdAt`, `updatedAt`.
- The frontend shows a simple form to create or edit tasks and a list with edit/delete actions.

