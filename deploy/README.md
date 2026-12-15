# Deploy

The API runs in Docker. Nginx on the server handles HTTPS and passes requests to it.
This replaces the lab app on both domains. Do it after the lab has been checked.

## First time (server)

1. Install Docker with the compose plugin (`docker compose version` must work) and git.
2. `git clone <repository URL> ~/series-tracker`
3. Create `~/series-tracker/backend/.env` (it stays on the server, git ignores it):

       ALLOWED_ORIGIN=https://andrian-pogrebniak.politechlinux.webuniverseua.com
       OMDB_API_KEY=<your OMDb key>

4. `~/series-tracker/deploy/deploy-backend.sh`
5. Create an API key and save the printed key:
   `cd ~/series-tracker/backend && docker compose exec api node dist/scripts/createKey.js andrian`
6. Nginx: copy `deploy/api.nginx.conf` over the current `api.` config in `/etc/nginx/sites-available/`,
   then `sudo nginx -t && sudo systemctl reload nginx`.
7. Stop the old lab service: `sudo systemctl disable --now notes-api`

The certificate from the lab already covers both names.

## Update backend (server)

    ~/series-tracker/deploy/deploy-backend.sh

## Logs and database

- Request log: `cd ~/series-tracker/backend && docker compose logs -f api`
- The database is in the Docker volume `series-data` and survives updates.

## Frontend (local)

Build locally: the server has only 1 GB of RAM.

    cd frontend
    NEXT_PUBLIC_API_URL=https://api.andrian-pogrebniak.politechlinux.webuniverseua.com npm run build
    scp -i ~/.ssh/pohrebniak-oci -r out ubuntu@92.5.125.35:site

Then on the server: `sudo cp -r ~/site/. /var/www/html/`
