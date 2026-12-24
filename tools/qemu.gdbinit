# ESP-IDF starts QEMU paused. Its GDB stub does not implement OpenOCD's reset halt.
set remotetimeout 10
target remote :3333
thbreak app_main
continue
