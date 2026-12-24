# T-Deck Pro USB tools

**Host experiment. No physical target has been approved.** Follow the
[first-board protocol](https://github.com/tasc-run/core/blob/main/docs/hardware/t-deck-pro.md)
and record the as-received firmware before opening a port. Keep
[Core #1](https://github.com/tasc-run/core/issues/1) open until a board run is recorded.

Run from Workspace on macOS or Linux. `pnpm device:detect` only lists candidate
USB serial paths under `/dev`. It never opens a port or identifies a PCB. Unplug
and reconnect the board to distinguish it from other devices. Use an explicit
path for every active operation. Opening a port can reset a board.

The active commands need Python 3.10+ and uv on the host. Once preflight passes,
uv prepares an isolated environment with pySerial 3.5 for the monitor or
[esptool 5.7.0](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/scripting.html)
for ROM commands. The first use may fetch packages. No Python installation or
global package changes are requested.

## Observe and preserve

Substitute the actual port, the verified PCB revision (`V1.0`, `V1.1`, or
`MAX`) and a unique local alias. The revision is an operator observation.
An ESP32-S3 alone cannot establish the board model, revision or fitted modules.

```sh
pnpm device:monitor --port "$PORT"
pnpm device:backup --port "$PORT" --revision "$REVISION" --id "$ALIAS"
```

The monitor reads ASCII at 115200 baud. Exit with Ctrl+C. Redact identifying
information from logs before sharing them. Use backup only on a device you
are allowed to copy. It resets the board, runs a temporary RAM stub, reads
the detected flash, verifies it against the chip and restarts the board.
Protected devices and unknown flash sizes are refused.

Keep `~/.local/share/tasc/backups/<alias>/` private. It contains a complete
flash image, SHA-256, declared PCB revision and a salted device fingerprint.
The dump may contain personal data or credentials. Store it on an encrypted
volume, exclude it from cloud sync, and never publish it. The tool refuses
to overwrite a backup. A backup alone does not establish a safe recovery path.

## Future physical releases

Both `device:flash` and `device:restore` stop before serial access until a
physical release is reviewed. Neither accepts firmware produced for QEMU.
There is no force flag. Review these prerequisites before enabling a target.

1. Record the precise board variant, peripherals, power, recovery controls,
   known-good recovery image, source commit, toolchain, expected boot marker
   and build ID. Confirm that writing the specified sectors is safe for the
   current partition layout and preserves user data.
2. Generate a physical manifest with `target` equal to `t-deck-pro`, `chip` equal
   to `esp32s3`, the exact `revision`, integer `flashBytes` and ordered `images`.
   Every image needs a sibling `.bin` filename in `file`, integer byte `offset`
   derived from the exact ESP-IDF build and a lowercase `sha256`. Review the
   release provenance, including all binaries, before adding its manifest
   SHA-256 to `APPROVED` in a reviewed change. Do not copy offsets from other builds.
3. For either command, provide the backup flags above, `--manifest <file>` and
   `--confirm <command>:<alias>:<full-manifest-sha256>` using `flash` or `restore`.
   Keep the approved release bundle available for recovery. The chip identity,
   capacity and revision must match the private backup. A changed baseline
   blocks initial installation.
4. Only the approved ranges are written and verified. Sector tails are preserved.
   Restore requires the original backup and the same release used during the
   attempted flash. It restores the image ranges, not unrelated data partitions
   or subsequent application data changes. There is no bulk erase or eFuse write.
   Verify the boot log on hardware and record the result separately.

Run `node --test test/device.test.mjs` for offline checks with a simulated flash
buffer. These tests require Python 3 and never open any serial device.
