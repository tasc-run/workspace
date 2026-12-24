"""Local USB operations. No physical target is certified until Core #1."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys

# Add a reviewed manifest SHA-256 per exact physical release in a code review.
# An arbitrary JSON file or a QEMU build must never confer write authority.
APPROVED = frozenset()
SECTOR = 4096
BACKUPS = Path.home() / ".local/share/tasc/backups"


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def release(args):
    require(APPROVED, "No approved physical release exists yet. See Core #1.")
    raw = args.manifest.read_bytes()
    key = digest(raw)
    require(key in APPROVED, "No approved physical release matches this manifest. See Core #1.")
    data = json.loads(raw)
    require(data["target"] == "t-deck-pro" and data["chip"] == "esp32s3"
            and data["revision"] == args.revision, "Wrong target or revision.")
    require(args.confirm == f"{args.command}:{args.id}:{key}", "Explicit release confirmation required.")
    entries = []
    end = 0
    for part in data["images"]:
        path = args.manifest.parent / part["file"]
        require(path.resolve().parent == args.manifest.parent.resolve() and path.is_file()
                and not path.is_symlink() and path.suffix == ".bin", "Invalid image path.")
        content = path.read_bytes()
        require(content and digest(content) == part["sha256"], "Image checksum mismatch.")
        offset = part["offset"]
        require(type(offset) is int and offset >= end and offset % SECTOR == 0,
                "Invalid or overlapping erase sectors.")
        end = offset + ((len(content) + SECTOR - 1) // SECTOR) * SECTOR
        require(end <= data["flashBytes"], "Image exceeds flash capacity.")
        entries.append((offset, end, content))
    require(entries, "No images in manifest.")
    return data["flashBytes"], entries, key


def load_backup(folder, revision, size):
    for path in [folder, folder / "backup.json", folder / "flash.bin"]:
        mode = path.lstat()
        require(mode.st_uid == os.getuid() and not mode.st_mode & 0o077
                and (stat.S_ISDIR(mode.st_mode) if path == folder else stat.S_ISREG(mode.st_mode)),
                "Backup must be private and owned by this user.")
    record = json.loads((folder / "backup.json").read_bytes())
    original = (folder / "flash.bin").read_bytes()
    require(record["revision"] == revision and len(original) == size
            and record["sha256"] == digest(original), "Backup revision, size or digest mismatch.")
    return record, original


def capture(folder, revision, mac, contents):
    folder.mkdir(mode=0o700, parents=True, exist_ok=False)
    salt = os.urandom(16)
    record = dict(revision=revision, salt=salt.hex(), device=digest(salt + mac), sha256=digest(contents))
    with (folder / "flash.bin").open("xb") as file:
        file.write(contents)
        file.flush()
        os.fsync(file.fileno())
    (folder / "backup.json").write_text(json.dumps(record) + "\n")
    load_backup(folder, revision, len(contents))


def update(esp, api, args, backup, images, size, mac, folder, key):
    record, original = backup
    require(digest(bytes.fromhex(record["salt"]) + mac) == record["device"], "This backup belongs to another device.")
    current = api.read_flash(esp, 0, size, no_progress=True)
    require(len(current) == size, "Incomplete flash read.")
    if args.command == "flash":
        require(current == original, "Flash changed since backup. Capture a fresh baseline.")
    else:
        require((folder / "release.sha256").read_text() == key,
                "Restore requires the release associated with this backup.")
    # Keep untouched bytes at the end of the last erase sector of every image.
    writes = []
    for start, end, image in images:
        payload = original[start:start + len(image)] if args.command == "restore" else image
        block = payload + current[start + len(image):end]
        if current[start:end] != block:
            writes.append((start, block))
    if writes:
        if args.command == "flash":
            # Preserve the recovery scope even if power is lost during a write.
            with (folder / "release.sha256").open("x") as record_file:
                record_file.write(key)
                record_file.flush()
                os.fsync(record_file.fileno())
        api.write_flash(esp, writes)
        api.verify_flash(esp, writes)


def serial_operation(args, folder, plan):
    from esptool import cmds
    from esptool.util import flash_size_bytes

    with cmds.connect_esp(port=args.port, chip="auto", connect_attempts=3) as rom:
        require(rom.CHIP_NAME == "ESP32-S3" and not rom.secure_download_mode
                and not rom.get_secure_boot_enabled() and not rom.get_flash_encryption_enabled(),
                "Unsupported or protected device. Stop and consult the board procedure.")
        mac = bytes(rom.read_mac())
        require(len(mac) == 6 and len(set(mac)) > 1, "Missing chip identity.")
        esp = cmds.run_stub(rom)
        cmds.attach_flash(esp)
        capacity = cmds.detect_flash_size(esp)
        require(capacity, "Unknown flash geometry.")
        size = flash_size_bytes(capacity)
        if args.command == "backup":
            data = cmds.read_flash(esp, 0, size, no_progress=True)
            require(len(data) == size, "Incomplete backup.")
            cmds.verify_flash(esp, [(0, data)])
            capture(folder, args.revision, mac, data)
        else:
            expected, images, backup, key = plan
            require(expected == size, "Unexpected flash capacity.")
            update(esp, cmds, args, backup, images, size, mac, folder, key)
        cmds.reset_chip(esp)
    print("Verified", args.command, "for", args.id)


def monitor(port):
    from serial import Serial
    with Serial(port=None, baudrate=115200, timeout=0.25) as connection:
        connection.dtr = connection.rts = False
        connection.port = port
        connection.open()
        while True:
            chunk = connection.read(1024)
            # Do not let device output send terminal control sequences.
            print("".join(chr(c) for c in chunk if c in (9, 10, 13) or 32 <= c < 127), end="", flush=True)


def main(argv, prepared):
    parser = argparse.ArgumentParser(allow_abbrev=False)
    parser.add_argument("command", choices=[argv[0]])
    parser.add_argument("--port", required=True)
    if argv[0] != "monitor":
        parser.add_argument("--revision", choices=["V1.0", "V1.1", "MAX"], required=True)
        parser.add_argument("--id", required=True, help="Unique, local backup alias")
    if argv[0] in ("flash", "restore"):
        parser.add_argument("--manifest", type=Path, required=True)
        parser.add_argument("--confirm", required=True)
    args = parser.parse_args(argv)
    folder = plan = None
    if args.command != "monitor":
        require(re.fullmatch(r"[a-z0-9][a-z0-9-]{0,47}", args.id), "Invalid backup alias.")
        folder = BACKUPS / args.id
        if args.command == "backup":
            require(not folder.exists(), "Use a fresh alias. Existing backups are never overwritten.")
        else:
            size, images, key = release(args)
            plan = size, images, load_backup(folder, args.revision, size), key
    require(re.fullmatch(r"/dev/(cu\.usb(modem|serial)[\w.-]*|tty(USB|ACM)\d+)", args.port)
            and stat.S_ISCHR(os.lstat(args.port).st_mode), "Select an explicit local USB serial port.")
    if not prepared:
        # Run the same preflight inside the isolated interpreter before any I/O.
        package = "pyserial==3.5" if args.command == "monitor" else "esptool==5.7.0"
        os.execvp("uv", ["uv", "run", "--no-config", "--no-project", "--isolated",
                         "--no-python-downloads", "--with", package, "python", "-IB",
                         __file__, "--prepared", *argv])
    if args.command == "monitor":
        monitor(args.port)
    else:
        serial_operation(args, folder, plan)


if __name__ == "__main__":
    os.umask(0o077)
    try:
        prepared = sys.argv[1:2] == ["--prepared"]
        argv = sys.argv[2:] if prepared else sys.argv[1:]
        require(argv and argv[0] in ("monitor", "backup", "flash", "restore"), "Specify a device command.")
        main(argv, prepared)
    except KeyboardInterrupt:
        sys.exit(130)
    except (OSError, ValueError, KeyError, TypeError) as error:
        sys.exit(str(error))
