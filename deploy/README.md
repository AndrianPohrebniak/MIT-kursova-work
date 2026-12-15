# Deploy

The API runs in Docker on the server. Nginx handles HTTPS and passes requests to the container
on `127.0.0.1:4000`. The server has only 1 GB of RAM, so images and the frontend are built
on your own machine.

- Site: https://andrian-pogrebniak.politechlinux.webuniverseua.com
- API: https://api.andrian-pogrebniak.politechlinux.webuniverseua.com (Swagger: `/docs`)

## First time (server)

1. Install Docker: `sudo apt-get install -y docker.io docker-compose-v2`
2. Create `~/series-api/.env` on the server (git does not track it):

       ALLOWED_ORIGIN=https://andrian-pogrebniak.politechlinux.webuniverseua.com
       OMDB_API_KEY=<your OMDb key>

   Optional: `RATE_LIMIT_PER_MINUTE=100`.
3. Deploy the backend (see below).
4. Create an API key. The key is printed once, save it:

       ssh -i ~/.ssh/pohrebniak-oci ubuntu@92.5.125.35 \
         "cd ~/series-api && sudo docker compose exec api node dist/scripts/createKey.js <name>"

5. Nginx: copy `deploy/api.nginx.conf` over the `api.` config in `/etc/nginx/sites-available/`,
   set `proxy_pass` to `http://127.0.0.1:4000`, then `sudo nginx -t && sudo systemctl reload nginx`.
   The certificate from the lab already covers both names.

## Deploy or update the backend (your machine)

Commit first: the commit hash goes into the image and `GET /version` shows it.

    bash deploy/deploy-backend.sh

The script builds the image for `linux/amd64`, sends it to the server over SSH, copies
`backend/docker-compose.yml` to `~/series-api/` and restarts the container.
It ends with the answer of `/version`. Change `SERVER` or `SSH_KEY` in the environment to use another server.

## Frontend (your machine)

    cd frontend
    NEXT_PUBLIC_API_URL=https://api.andrian-pogrebniak.politechlinux.webuniverseua.com npm run build
    ssh -i ~/.ssh/pohrebniak-oci ubuntu@92.5.125.35 'rm -rf ~/site && mkdir ~/site'
    scp -i ~/.ssh/pohrebniak-oci -r out/. ubuntu@92.5.125.35:site/
    ssh -i ~/.ssh/pohrebniak-oci ubuntu@92.5.125.35 'sudo cp -r ~/site/. /var/www/html/'

After this build, run a plain `npm run build` again, so local `out/` points to `localhost:4000`.

## Logs, database, rollback

- Request log: `ssh ... "cd ~/series-api && sudo docker compose logs -f api"`
- The database is in the Docker volume `series-api_series-data`. It survives updates.
- Change settings: edit `~/series-api/.env`, then `sudo docker compose up -d --force-recreate`.
- Roll back to the lab app: restore `~/api.conf.lab-backup` over the `api.` Nginx config,
  `sudo systemctl enable --now notes-api`, reload Nginx.
