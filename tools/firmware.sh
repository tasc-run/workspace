#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ ! -f ../core/firmware/CMakeLists.txt ]; then
    echo "Missing Core checkout. See docs/index.md." >&2
    exit 1
fi

mode=${1:-}
if [ "$#" -gt 0 ]; then shift; fi
if [ "${1:-}" = -- ]; then shift; fi
selected=${TASC_CORE-}
case "$#:${1-}" in
    0:) ;;
    1:--core=*) selected=${1#--core=} ;;
    2:--core) selected=$2 ;;
    *) echo 'Usage: pnpm firmware:<command> [--core rust|tinygo]' >&2; exit 2 ;;
esac
if [ "$#" -gt 0 ] && [ -z "$selected" ]; then echo 'Missing Core name' >&2; exit 2; fi
TASC_CORE=${selected:-rust}
case "$TASC_CORE" in
    rust|tinygo) ;;
    *) echo 'Expected --core rust or --core tinygo' >&2; exit 2 ;;
esac
export TASC_CORE

# The checkout owner must create and write the bind mount on native Linux.
mkdir -p ../core/firmware/build
TASC_BUILD_USER="$(id -u):$(id -g)"
export TASC_BUILD_USER

case "$mode" in
    build)
        docker compose run --rm --build -T firmware
        echo 'QEMU only. Do not flash these binaries to a physical device.'
        ;;
    board)
        case "${TASC_BOARD:-}" in
            tdeck-pro-v10|tdeck-pro-v11) ;;
            *) echo 'Set TASC_BOARD=tdeck-pro-v10 or tdeck-pro-v11 to match the PCB.' >&2; exit 2 ;;
        esac
        echo 'Experimental board image. Build only. No flash or erase.'
        exec docker compose run --rm --build --no-deps -T firmware idf.py \
            -B "build/$TASC_BOARD-$TASC_CORE" "-DTASC_BOARD=$TASC_BOARD" "-DTASC_CORE=$TASC_CORE" build
        ;;
    secure-screen)
        mkdir -p -m 700 .qemu/secure
        exec docker compose run --rm --no-deps -T -e TASC_FROZEN=1 -e TASC_PROTECTED=1 -e PORT=4179 \
            -p 127.0.0.1:4179:4179 -v "$PWD/.qemu/secure:/data" -v "$PWD/../core/firmware/build:/project/build:ro" emulator
        ;;
    relay)
        exec docker compose run --rm --no-deps -T firmware sh test/find-relay.sh
        ;;
    widgets|sqlite|pages|capacity|contacts|calendar|portable|portable-db|portable-contacts|secure|travel|field|finder|find-network)
        exec docker compose run --rm --no-deps -T -e TASC_FROZEN=1 -e TASC_DB_STRESS="${TASC_DB_STRESS:-0}" \
            -v "$PWD/../core/firmware/build:/project/build:ro" firmware node "/emulator/$mode.mjs"
        ;;
    test)
        exec docker compose run --rm --build -T firmware sh -ec 'sh test/run.sh && node /emulator/smoke.mjs "$1"' sh "${selected:-both}"
        ;;
    ui)
        exec docker compose run --rm --build -T firmware sh -ec 'sh test/ui-wasm.sh && node /emulator/smoke.mjs "$1" ui' sh "${selected:-both}"
        ;;
    apps|manager)
        exec docker compose run --rm --build -T firmware node /emulator/smoke.mjs "${selected:-both}" "$mode"
        ;;
    emulate)
        mkdir -p -m 700 .qemu
        exec docker compose run --rm --build -v "$PWD/.qemu:/data" firmware flock -n /data/terminal.lock node /emulator/flash.mjs
        ;;
    debug)
        exec docker compose run --rm --build firmware idf.py -B "build/$TASC_CORE" "-DTASC_CORE=$TASC_CORE" qemu --qemu-extra-args='-m 16M -nic none' gdb -x /qemu.gdbinit
        ;;
    screen)
        mkdir -p -m 700 .qemu
        docker compose up --build --force-recreate -d --wait emulator
        echo "Tasc QEMU · $TASC_CORE  http://127.0.0.1:4178/"
        ;;
    *)
        echo 'Expected build, board, test, widgets, sqlite, pages, capacity, contacts, calendar, portable, portable-db, portable-contacts, secure, travel, field, finder, find-network, relay, secure-screen, ui, apps, manager, emulate, debug or screen.' >&2
        exit 2
        ;;
esac
