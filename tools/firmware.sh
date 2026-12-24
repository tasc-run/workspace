#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ ! -f ../core/firmware/CMakeLists.txt ]; then
    echo "Missing Core checkout. See docs/index.md." >&2
    exit 1
fi

# The checkout owner must create and write the bind mount on native Linux.
mkdir -p ../core/firmware/build
TASC_BUILD_USER="$(id -u):$(id -g)"
export TASC_BUILD_USER

case "$1" in
    build)
        docker compose run --rm --build -T firmware idf.py build
        echo 'QEMU only. Do not flash these binaries to a physical device.'
        ;;
    test)
        exec docker compose run --rm --build -T firmware sh -ec 'sh test/run.sh && python /emulator/console.py smoke'
        ;;
    emulate)
        exec docker compose run --rm --build firmware idf.py qemu --qemu-extra-args='-nic none'
        ;;
    debug)
        exec docker compose run --rm --build firmware idf.py qemu --qemu-extra-args='-nic none' gdb -x /qemu.gdbinit
        ;;
    screen)
        docker compose up --build --force-recreate -d --wait emulator
        echo 'Tasc QEMU  http://127.0.0.1:4178/'
        ;;
    *)
        echo 'Expected build, test, emulate, debug or screen.' >&2
        exit 2
        ;;
esac
