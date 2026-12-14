#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
    echo "Usage: $0 <deck-path> [presenter] [port]" >&2
    echo "Example: $0 _internal/pos-malaysia-presentation pradeep 8765" >&2
    exit 1
fi

DECK="${1%/}"
PRESENTER="${2:-}"
PORT="${3:-8765}"

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILDER="$REPO_ROOT/$DECK/builder/build.py"
SERVE_DIR="$REPO_ROOT/$DECK/generated/overview"

if [[ ! -f "$BUILDER" ]]; then
    echo "Builder not found: $BUILDER" >&2
    exit 1
fi

BUILD_ARGS=()
if [[ -n "$PRESENTER" ]]; then
    BUILD_ARGS+=(--presenter "$PRESENTER")
fi

echo "Building $DECK${PRESENTER:+ (presenter: $PRESENTER)}..."
python3 "$BUILDER" "${BUILD_ARGS[@]}"

if [[ ! -d "$SERVE_DIR" ]]; then
    echo "Serve directory not found after build: $SERVE_DIR" >&2
    exit 1
fi

echo
echo "Serving at http://localhost:$PORT/  (Ctrl+C to stop)"
cd "$SERVE_DIR"
exec python3 -m http.server "$PORT"
