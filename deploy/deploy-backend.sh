#!/usr/bin/env bash
# Run on your own machine, from anywhere. Builds the image for the server and starts it there.
set -euo pipefail

SERVER="${SERVER:-ubuntu@92.5.125.35}"
KEY="${SSH_KEY:-$HOME/.ssh/pohrebniak-oci}"
SSH="ssh -i $KEY $SERVER"
BACKEND="$(cd "$(dirname "$0")/../backend" && pwd)"

# The commit hash goes into the image: GET /version shows it.
export GIT_COMMIT="$(git -C "$BACKEND" rev-parse --short HEAD)"

# The server is x86_64, a Mac with Apple silicon is not.
docker buildx build --platform linux/amd64 --build-arg GIT_COMMIT="$GIT_COMMIT" \
  -t series-api:latest --load "$BACKEND"

docker save series-api:latest | gzip | $SSH 'gunzip | sudo docker load'
$SSH 'mkdir -p ~/series-api'
scp -i "$KEY" "$BACKEND/docker-compose.yml" "$SERVER:series-api/docker-compose.yml"
$SSH 'cd ~/series-api && sudo docker compose up -d --no-build'

# Give the container a moment to start listening.
$SSH 'curl -fsS --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:4000/version'
echo
