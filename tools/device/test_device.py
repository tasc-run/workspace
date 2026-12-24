"""Offline-only checks. No serial module, network or USB access."""
import importlib.util
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest
from unittest.mock import Mock, patch

spec = importlib.util.spec_from_file_location("device", Path(__file__).with_name("device.py"))
device = importlib.util.module_from_spec(spec)
spec.loader.exec_module(device)


class USBTests(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        root = Path(temp.name)
        self.folder = root / "backup"
        self.original = b"A" * (device.SECTOR * 4)
        self.mac = bytes(range(6))
        self.args = SimpleNamespace(command="flash", id="unit", revision="V1.1", manifest=root / "release.json")
        self.image = b"B" * 1234
        (root / "app.bin").write_bytes(self.image)
        self.part = dict(file="app.bin", sha256=device.digest(self.image), offset=device.SECTOR)
        self.manifest = dict(target="t-deck-pro", chip="esp32s3", revision="V1.1",
                             flashBytes=len(self.original), images=[self.part])
        device.capture(self.folder, self.args.revision, self.mac, self.original)

    def plan(self, confirm=True):
        self.args.manifest.write_text(json.dumps(self.manifest))
        key = device.digest(self.args.manifest.read_bytes())
        self.args.confirm = "flash:unit:" + key if confirm else "yes"
        with patch.object(device, "APPROVED", {key}):
            return device.release(self.args)

    def test_backup_cannot_be_overwritten_or_substituted(self):
        with self.assertRaises(FileExistsError):
            device.capture(self.folder, self.args.revision, self.mac, self.original)
        path = self.folder / "flash.bin"
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)
        path.write_bytes(b"X" * len(self.original))
        with self.assertRaisesRegex(ValueError, "digest"):
            device.load_backup(self.folder, self.args.revision, len(self.original))

    def test_target_revision_confirmation_hash_and_sectors(self):
        for overrides in [dict(target="qemu"), dict(chip="esp32"), dict(revision="V1.0"),
                          dict(images=[]), dict(images=[self.part, self.part]), dict(flashBytes=4096)]:
            with patch.dict(self.manifest, overrides), self.assertRaises(ValueError):
                self.plan()
        for overrides in [dict(offset=1), dict(offset=-4096), dict(sha256="wrong"), dict(file="../app.bin")]:
            with patch.dict(self.part, overrides), self.assertRaises(ValueError):
                self.plan()
        with self.assertRaisesRegex(ValueError, "confirmation"):
            self.plan(False)

    def test_no_writes_on_identity_or_baseline_mismatch(self):
        size, images, key = self.plan()
        backup = device.load_backup(self.folder, self.args.revision, size)
        api = Mock()
        api.read_flash.return_value = b"Z" * size
        for mac in (b"other!", self.mac):
            with self.assertRaises(ValueError):
                device.update(None, api, self.args, backup, images, size, mac, self.folder, key)
        api.write_flash.assert_not_called()

    def test_flash_and_restore_preserve_neighbor_data_and_verify_written_sectors(self):
        size, images, key = self.plan()
        backup = device.load_backup(self.folder, self.args.revision, size)
        api = Mock()
        start = device.SECTOR
        for command, contents, expected in [
            ("flash", self.original, self.image + b"A" * (start - len(self.image))),
            ("restore", b"Z" * size, b"A" * len(self.image) + b"Z" * (start - len(self.image))),
        ]:
            self.args.command = command
            api.read_flash.return_value = contents
            device.update(None, api, self.args, backup, images, size, self.mac, self.folder, key)
            api.write_flash.assert_called_once_with(None, [(start, expected)])
            api.verify_flash.assert_called_once_with(None, [(start, expected)])
            api.reset_mock()
        with self.assertRaisesRegex(ValueError, "associated"):
            device.update(None, api, self.args, backup, images, size, self.mac, self.folder, "mismatch")
        api.write_flash.assert_not_called()


if __name__ == "__main__":
    os.umask(0o077)
    unittest.main()
