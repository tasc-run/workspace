import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const [command, ...args] = process.argv.slice(2);
if (command === 'detect' && !args.length) {
  // Opening a serial port can reset a board. Listing names never opens a port.
  const ports = readdirSync('/dev', { withFileTypes: true })
    .filter(entry => entry.isCharacterDevice() && /^(cu\.usb(modem|serial)[\w.-]*|tty(USB|ACM)\d+)$/.test(entry.name))
    .map(entry => join('/dev', entry.name)).sort();
  console.log(ports.length ? ports.join('\n') : 'No USB serial candidates found.');
} else if (['backup', 'monitor', 'flash', 'restore'].includes(command)) {
  const child = spawnSync('python3', ['-IB', join(import.meta.dirname, 'device.py'), command, ...args], { stdio: 'inherit' });
  if (child.error) console.error(child.error.message);
  process.exitCode = child.status ?? 1;
} else {
  console.error('Use detect, backup, monitor, flash or restore. See tools/device/README.md.');
  process.exitCode = 2;
}
