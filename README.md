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

## API keys

All other endpoints require the `X-API-Key` header. Create a key (only its hash is stored):

    cd backend
    npm run key:create -- <name>
