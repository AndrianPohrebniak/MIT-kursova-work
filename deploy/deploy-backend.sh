#!/usr/bin/env bash
# Run on the server, inside the cloned repository.
set -euo pipefail
cd "$(dirname "$0")/../backend"

git pull --ff-only
# The commit hash goes into the image: GET /version shows it.
export GIT_COMMIT="$(git rev-parse --short HEAD)"
docker compose up -d --build
# Give the container a moment to start listening.
curl -fsS --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:4000/version
echo
