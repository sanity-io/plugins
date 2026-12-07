#!/usr/bin/env bash
# The plugin end to end: a real Sanity Studio (`sanity dev`) on a fake Content Lake,
# the real handler, driven in Chromium by Playwright.
#
#   e2e/run.sh                                                    # on a fake VocalStack: no key, nothing billed
#   VOCALSTACK_API_KEY=vs_key_… AUDIO=~/speech.mp3 e2e/run.sh     # on the real VocalStack
#
# Optional: AUDIO (default e2e/fixtures/episode-042.mp3), VOCALSTACK_API_URL (with a key;
# default https://api.vocalstack.com), CHROME_PATH, SHOTS (screenshots; default e2e/shots).
# See e2e/README.md.
set -euo pipefail
cd "$(dirname "$0")/.."

AUDIO="${AUDIO:-e2e/fixtures/episode-042.mp3}"
AUDIO="$(cd "$(dirname "$AUDIO")" && pwd)/$(basename "$AUDIO")"
export AUDIO

LAKE_PORT=8711     # HTTPS + HTTP/2, for the Studio
HANDLER_PORT=8712
PLAIN_PORT=8713    # the same lake on plain HTTP, for the handler and the file CDN
INSPECT_PORT=8811  # the test reads documents here
STUDIO_PORT=3711
FAKE_PORT=8714     # the fake VocalStack, when there is no key
PORTS="$LAKE_PORT $HANDLER_PORT $PLAIN_PORT $INSPECT_PORT $STUDIO_PORT"

if [ -z "${VOCALSTACK_API_KEY:-}" ]; then
  FAKE=1
  PORTS="$PORTS $FAKE_PORT"
  export VOCALSTACK_API_KEY=e2e-fake-key
  export VOCALSTACK_API_URL="http://127.0.0.1:$FAKE_PORT"
else
  FAKE=
  export VOCALSTACK_API_URL="${VOCALSTACK_API_URL:-https://api.vocalstack.com}"
fi

# Whether something listens on a port (bash's own /dev/tcp: the same on macOS and Linux).
listening() { (exec 3<>"/dev/tcp/127.0.0.1/$1") 2>/dev/null; }
for p in $PORTS; do
  if listening "$p"; then echo "Port $p is in use; stop whatever runs there first." >&2; exit 1; fi
done

LOGS=e2e/.logs
mkdir -p "$LOGS"
PIDS=""
stop() {
  # shellcheck disable=SC2086
  [ -z "$PIDS" ] || kill $PIDS 2>/dev/null || true
  # `sanity dev` may leave a child behind.
  if command -v lsof >/dev/null 2>&1; then
    for p in $PORTS; do lsof -ti "tcp:$p" -sTCP:LISTEN 2>/dev/null | xargs kill 2>/dev/null || true; done
  fi
}
trap stop EXIT INT TERM

# The test runs the committed dist/: build it from src/ first.
pnpm -s build

if [ -n "$FAKE" ]; then
  PORT=$FAKE_PORT node e2e/fake-vocalstack.mjs >"$LOGS/vocalstack.log" 2>&1 &
  PIDS="$PIDS $!"
fi
PORT=$LAKE_PORT PLAIN_PORT=$PLAIN_PORT node e2e/fake-lake.mjs >"$LOGS/lake.log" 2>&1 &
PIDS="$PIDS $!"
HANDLER_PORT=$HANDLER_PORT LAKE_URL="http://127.0.0.1:$PLAIN_PORT" node e2e/handler-server.mjs >"$LOGS/handler.log" 2>&1 &
PIDS="$PIDS $!"
(
  cd e2e/studio
  SANITY_TELEMETRY_DISABLED=1 \
    SANITY_STUDIO_LAKE_URL="https://localhost:$LAKE_PORT" \
    SANITY_STUDIO_HANDLER_URL="http://127.0.0.1:$HANDLER_PORT/api/vocalstack" \
    exec ../../node_modules/.bin/sanity dev --host 127.0.0.1 --port "$STUDIO_PORT" >"../../$LOGS/studio.log" 2>&1
) &
PIDS="$PIDS $!"

wait_for() {
  # Up when it answers at all.
  for _ in $(seq 1 120); do [ "$(curl -s -o /dev/null -w '%{http_code}' "$1")" != 000 ] && return 0; sleep 0.5; done
  echo "$2 did not start; see $LOGS/" >&2; exit 1
}
[ -z "$FAKE" ] || wait_for "http://127.0.0.1:$FAKE_PORT/v1/me" "The fake VocalStack"
wait_for "http://127.0.0.1:$INSPECT_PORT/" "The fake Content Lake"
wait_for "http://127.0.0.1:$HANDLER_PORT/api/vocalstack/connection" "The handler"
wait_for "http://127.0.0.1:$STUDIO_PORT/" "The Studio"

STUDIO_URL="http://127.0.0.1:$STUDIO_PORT" \
  LAKE_INSPECT_URL="http://127.0.0.1:$INSPECT_PORT" \
  LAKE_PLAIN_URL="http://127.0.0.1:$PLAIN_PORT" \
  node e2e/transcribe.spec.mjs
