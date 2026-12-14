# Series Tracker

Course work: an API for tracking watched TV series, with data from TVMaze.

## Run the backend

Requires Node.js 22 or newer.

    cd backend
    npm ci
    npm run dev

## Endpoints

| Method | Path | Key | Description |
|---|---|---|---|
| GET | /health | no | Service is running |
| GET | /version | no | App version and git commit |
| GET | /me | yes | Name of the API key owner |
| GET | /shows/search?q= | yes | Search series in TVMaze |
| GET | /my-shows?status= | yes | My list, optional status filter |
| POST | /my-shows | yes | Add a series: `{"tvmazeId": 1, "status": "planned"}` |
| GET | /my-shows/:id | yes | One entry of my list |
| PATCH | /my-shows/:id | yes | Change `status` or `rating` (1-10 or null) |
| DELETE | /my-shows/:id | yes | Remove from my list |
| GET | /my-shows/:id/notes | yes | Notes of a series |
| POST | /my-shows/:id/notes | yes | Add a note: `{"text": "..."}` |
| PATCH | /notes/:noteId | yes | Edit a note |
| DELETE | /notes/:noteId | yes | Delete a note |

## API keys

All other endpoints require the `X-API-Key` header. Create a key (only its hash is stored):

    cd backend
    npm run key:create -- <name>

## Run the frontend

    cd frontend
    npm ci
    npm run dev

Open http://localhost:3000 and enter your API key.
