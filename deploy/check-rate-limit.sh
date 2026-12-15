#!/usr/bin/env bash
# Checks the rate limit of one API key: sends requests until the API answers 429.
#
# Usage:  bash deploy/check-rate-limit.sh <api-key> [base-url] [max-requests]
# Default base URL is the production API. Example for a local run:
#         bash deploy/check-rate-limit.sh <key> http://localhost:4000
#
# Warning: the key stays blocked until the minute window ends (the script prints how long).
set -u

KEY="${1:-}"
BASE="${2:-https://api.andrian-pogrebniak.politechlinux.webuniverseua.com}"
MAX="${3:-300}"

if [ -z "$KEY" ]; then
  echo "Usage: bash deploy/check-rate-limit.sh <api-key> [base-url] [max-requests]" >&2
  exit 2
fi

headers=$(mktemp)
trap 'rm -f "$headers"' EXIT

first_429=0
ok=0
limit="?"

for ((i = 1; i <= MAX; i++)); do
  status=$(curl -s -o /dev/null -D "$headers" -w '%{http_code}' -H "X-API-Key: $KEY" "$BASE/me")

  if [ "$status" = "401" ]; then
    echo "401: the API key is wrong. Nothing was tested." >&2
    exit 2
  fi
  if [ "$status" = "000" ]; then
    echo "No answer from $BASE" >&2
    exit 2
  fi

  limit=$(tr -d '\r' < "$headers" | awk -F': ' 'tolower($1)=="x-ratelimit-limit" {print $2}')
  remaining=$(tr -d '\r' < "$headers" | awk -F': ' 'tolower($1)=="x-ratelimit-remaining" {print $2}')

  if [ "$status" = "429" ]; then
    first_429=$i
    retry=$(tr -d '\r' < "$headers" | awk -F': ' 'tolower($1)=="retry-after" {print $2}')
    break
  fi
  ok=$((ok + 1))
  printf '\r%s requests, status %s, remaining %s' "$i" "$status" "${remaining:-?}"
done
echo

if [ "$first_429" -eq 0 ]; then
  echo "FAIL: no 429 after $MAX requests (limit header: $limit)."
  exit 1
fi

echo "Limit from the header: $limit per minute"
echo "Passed: $ok requests, the ${first_429}th request got 429"
echo "Retry-After: ${retry:-?} seconds"

# The 429 must come right after the limit is used up (the window may have started earlier,
# so fewer passed requests than the limit is also possible, more is not).
if [ "$limit" != "?" ] && [ "$ok" -le "$limit" ]; then
  echo "OK: the rate limit works."
else
  echo "FAIL: more requests passed than the limit allows."
  exit 1
fi
