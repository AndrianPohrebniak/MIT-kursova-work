# Series Tracker

Course work: an API for tracking watched TV series, with data from TVMaze.

## Run the backend

Requires Node.js 22 or newer.

    cd backend
    npm ci
    npm run dev

## Endpoints

Swagger UI: `http://localhost:4000/docs` (spec: `/openapi.json`). Both are public. Press **Authorize** and paste your API key.

| Method | Path | Key | Description |
|---|---|---|---|
| GET | /health | no | Service is running |
| GET | /version | no | App version and git commit |
| GET | /about | no | Author, group, university and project info |
| GET | /admin/logs | admin key | Request log, filters: `limit`, `key`, `status`, `method` |
| GET | /me | yes | My profile |
| PATCH | /me | yes | Update `name`, `email`, `phone`, `city`, `about` |
| GET | /stats | yes | My watching statistics |
| GET | /shows/popular | yes | Popular series (fixed list, cached for an hour) |
| GET | /shows/search?q= | yes | Search series in TVMaze |
| GET | /shows/:id | yes | Full info: summary, cast, ratings |
| GET | /shows/:id/comments | yes | Comments of all users |
| POST | /shows/:id/comments | yes | Add a comment: `{"text": "..."}` |
| DELETE | /comments/:commentId | yes | Delete my comment |
| GET | /my-shows?status=&tag=&sort=&order= | yes | My list: filter by status and tag id, sort by `created`, `title`, `rating` |
| POST | /my-shows | yes | Add a series: `{"tvmazeId": 1, "status": "planned"}` |
| GET | /my-shows/:id | yes | One entry of my list |
| PATCH | /my-shows/:id | yes | Change `status` or `rating` (1-10 or null) |
| DELETE | /my-shows/:id | yes | Remove from my list |
| GET | /my-shows/:id/notes | yes | Notes of a series |
| POST | /my-shows/:id/notes | yes | Add a note: `{"text": "..."}` |
| PATCH | /notes/:noteId | yes | Edit a note |
| DELETE | /notes/:noteId | yes | Delete a note |
| GET | /tags | yes | My tags with the number of series |
| POST | /tags | yes | Create a tag: `{"name": "..."}` |
| PATCH | /tags/:tagId | yes | Rename a tag |
| DELETE | /tags/:tagId | yes | Delete a tag |
| PUT | /my-shows/:id/tags/:tagId | yes | Add a tag to a series |
| DELETE | /my-shows/:id/tags/:tagId | yes | Remove a tag from a series |

## API keys

All other endpoints require the `X-API-Key` header. Create a key (only its hash is stored):

    cd backend
    npm run key:create -- <name>

## Run the frontend

    cd frontend
    npm ci
    npm run dev

Open http://localhost:3000 and enter your API key.

## Rate limit and logging

- Each API key may send 100 requests per minute (`RATE_LIMIT_PER_MINUTE`). Over the limit: `429` with a `Retry-After` header. Service endpoints are not limited.
- Every request is logged to stdout: time, key id and name, method, URL, status, duration. The key itself is never logged.
- The same rows are stored in the `request_logs` table (the newest 10 000). `GET /admin/logs` shows them. It needs the header `X-Admin-Key` with the value of `ADMIN_KEY` from `.env`. API keys do not work there. Without `ADMIN_KEY` the endpoint answers 404.

## Docker and deploy

The backend has a `Dockerfile` and `docker-compose.yml`. Server steps are in [deploy/README.md](deploy/README.md).
