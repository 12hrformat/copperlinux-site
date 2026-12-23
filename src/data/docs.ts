export interface DocBlock {
  type: 'p' | 'h2' | 'list' | 'code' | 'note';
  text?: string;
  items?: string[];
  code?: string;
  label?: string;
  id?: string;
}

export interface DocArticle {
  slug: string;
  category: 'Getting Started' | 'System' | 'Ingot' | 'Desktop' | 'Development' | 'Reference';
  title: string;
  summary: string;
  status: 'Current' | 'Preview' | 'Reference';
  blocks: DocBlock[];
}

export const DOC_CATEGORIES: DocArticle['category'][] = [
  'Getting Started',
  'System',
  'Ingot',
  'Desktop',
  'Development',
  'Reference',
];

export const DOC_ARTICLES: DocArticle[] = [
  {
    slug: 'introduction',
    category: 'Getting Started',
    title: 'Introduction to Copper Linux',
    summary: 'An orientation to Copper Linux, its independent source-built design, and how this documentation is structured.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'Copper Linux is an independent, open-source x86_64 Linux distribution built from source rather than derived from Debian, Ubuntu, or Arch Linux. It ships with systemd as PID 1, Bash and Zsh, a writable overlay live environment with optional persistence, and its own POSIX shell package manager named Ingot.',
      },
      {
        type: 'p',
        text: 'The current public release (v1.2.0-alpha.1) is an experimental preview intended for virtual machines and testing rather than production-critical systems. Every article below distinguishes what currently ships on the default branch from work under active development.',
      },
      {
        type: 'h2',
        id: 'sections-overview',
        text: 'How this documentation is organized',
      },
      {
        type: 'list',
        items: [
          'Getting Started covers downloading an ISO from Releases or GitHub Actions artifacts, verifying SHA-256 checksums, and booting with persistence.',
          'System documents iso/live/init, systemd as the sole PID 1, copper-firstboot, copperinstaller, and wired/wireless networking.',
          'Ingot details every verified subcommand, SHA-256 verification, scratch-root testing, and the 274-package index in copper-ingot-repo.',
          'Desktop explains startxfce, startniri, optional Hyprland installation, copper-desktop fallback, and graphics flags.',
          'Development covers building with sudo bash iso/build.sh, running the 47 gate scripts in tests/, and repository layout.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-copper',
    category: 'Getting Started',
    title: 'What is Copper Linux?',
    summary: 'How independence, upstream software, and project-authored tooling fit together.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'An independent distribution does not rewrite every upstream utility from scratch. Copper Linux compiles and integrates proven open-source software—including Linux 6.12.x, systemd, BusyBox, Bash, Zsh, XFCE, and Niri—without inheriting another distribution’s package database, release cycle, or installer stack.',
      },
      {
        type: 'p',
        text: 'Copper’s own engineering lives in iso/build.sh, iso/live/init, the C first-boot wizard (copper-firstboot.c), copperinstaller, desktop launchers, Plymouth theming, the 47 automated test gates, and the Ingot package manager.',
      },
      {
        type: 'note',
        text: 'Separate active branch: Copper Veil (fix/copper-veil) implements staged per-domain isolation using transient systemd units, cgroup/BPF filtering, and Landlock ABI 6, but it is not yet merged into the main default release.',
      },
    ],
  },
  {
    slug: 'downloading-copper',
    category: 'Getting Started',
    title: 'Downloading and verifying an ISO',
    summary: 'How to obtain builds from GitHub Releases or Actions artifacts and check SHA-256 integrity.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'Official Copper Linux images are published through GitHub Releases under 12hrformat/copperlinux. For the very latest automated builds between tagged releases, the repository’s Actions tab publishes copper-iso.zip alongside its SHA-256 digest as workflow artifacts.',
      },
      {
        type: 'h2',
        id: 'verify-checksum',
        text: 'Verifying integrity with SHA-256',
      },
      {
        type: 'code',
        label: 'Linux / macOS verification',
        code: 'sha256sum copper-linux-*.iso\n# Compare the printed 64-character hex digest with the release checksum',
      },
      {
        type: 'code',
        label: 'Windows PowerShell verification',
        code: 'Get-FileHash .\\copper-linux-*.iso -Algorithm SHA256',
      },
    ],
  },
  {
    slug: 'running-in-a-vm',
    category: 'Getting Started',
    title: 'Running Copper Linux in a virtual machine',
    summary: 'Recommended QEMU/KVM and VMware settings matching the tested preview configuration.',
    status: 'Preview',
    blocks: [
      {
        type: 'p',
        text: 'Current desktop previews are routinely tested in QEMU (via CI) and VMware. Virtualized x86_64 hardware with a wired NAT or bridged Ethernet adapter provides the smoothest starting experience.',
      },
      {
        type: 'list',
        items: [
          'Architecture: x86_64 (64-bit guest, BIOS or UEFI).',
          'Memory: 2 GB minimum for console/XFCE; 4 GB–8 GB recommended for Niri, Hyprland, and browsing.',
          'CPU: 2 virtual cores.',
          'Network: Wired virtual Ethernet adapter (configured automatically via udhcpc).',
          'Optional persistence: attach a spare virtual disk so copper-firstboot can format it with the COPPER label.',
        ],
      },
      {
        type: 'code',
        label: 'Example QEMU/KVM command',
        code: 'qemu-system-x86_64 \\\n  -enable-kvm \\\n  -m 4096 \\\n  -smp 2 \\\n  -cdrom copper-linux-*.iso \\\n  -boot d \\\n  -nic user,model=virtio-net-pci',
      },
    ],
  },
  {
    slug: 'installation-first-boot',
    category: 'Getting Started',
    title: 'First boot, persistence, and copperinstaller',
    summary: 'How writable overlay persistence works and how to stage users and packages.',
    status: 'Preview',
    blocks: [
      {
        type: 'p',
        text: 'Because the live ISO is read-only (iso9660), iso/live/init stacks a writable overlay filesystem on top. By default that upper layer lives in tmpfs (RAM, session-only). If a disk or partition carrying the filesystem label COPPER is attached, init mounts it instead so changes persist across reboots.',
      },
      {
        type: 'p',
        text: 'On first boot, copper-firstboot runs on tty1 to create your user account and optionally format a spare whole disk or unused USB partition with the COPPER label. Formatting existing partitions requires explicitly typing ERASE, and the live boot medium itself is never offered.',
      },
      {
        type: 'h2',
        id: 'copperinstaller-usage',
        text: 'Using copperinstaller',
      },
      {
        type: 'p',
        text: 'copperinstaller is Copper’s archinstall-inspired setup utility (not a Python port of archinstall). Every staged change saves to /etc/copperinstaller.conf with mode 0600, and the interactive Start action prints all settings before applying them.',
      },
      {
        type: 'code',
        label: 'Verified copperinstaller commands',
        code: 'sudo copperinstaller\nsudo copperinstaller add-user alice --admin\nsudo copperinstaller network\nsudo copperinstaller select-packages\nsudo copperinstaller install curl git\nsudo copperinstaller start',
      },
    ],
  },
  {
    slug: 'system-architecture',
    category: 'System',
    title: 'System architecture & boot process',
    summary: 'Tracing GRUB, iso/live/init, overlay root, and systemd as the sole PID 1.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'Copper Linux boots as a grub-mkrescue image: GRUB loads vmlinuz and initrd.img, then the BusyBox ash script at iso/live/init mounts proc/sys/dev, finds the medium carrying /boot/copper-media, stacks the writable overlay, creates /var/run -> /run and a hardened /tmp tmpfs (nosuid,nodev,noexec), and calls switch_root into /lib/systemd/systemd.',
      },
      {
        type: 'p',
        text: 'systemd is the only PID 1—there is no legacy custom init fallback. If /lib/systemd/systemd is absent from the merged root, init stops in the rescue shell. Supported copper.persist= kernel options accept auto, off, LABEL=, UUID=, PARTLABEL=, PARTUUID=, or /dev/<name>.',
      },
      {
        type: 'code',
        label: 'Inspect running systemd units',
        code: 'systemctl status\nsystemctl list-units "copper-*"\nsystemctl --failed',
      },
    ],
  },
  {
    slug: 'networking-hardware',
    category: 'System',
    title: 'Networking and hardware compatibility',
    summary: 'Wired DHCP helper, iwd/NetworkManager Wi-Fi status, and current limits.',
    status: 'Preview',
    blocks: [
      {
        type: 'p',
        text: 'Wired Ethernet is started by copper-dhcp, which detects the first non-loopback interface under /sys/class/net, raises it directly via SIOCSIFFLAGS, and runs BusyBox udhcpc with /usr/share/udhcpc/default.script in the background so boot is never blocked.',
      },
      {
        type: 'p',
        text: 'On the current ISO source tree, NetworkManager uses iwd for Wi-Fi alongside the copper-wifi launcher and iwctl terminal client. However, wireless firmware coverage across physical laptops remains incomplete—wired Ethernet is the reliable baseline for the v1.2.0-alpha.1 preview.',
      },
      {
        type: 'code',
        label: 'Inspect interfaces and Wi-Fi',
        code: 'ip addr show\nip route show\niwctl station list',
      },
    ],
  },
  {
    slug: 'ingot-introduction',
    category: 'Ingot',
    title: 'Ingot architecture and repository format',
    summary: 'How the pure POSIX sh package manager validates and installs 274 payloads.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'Ingot lives at iso/rootfs-overlay/usr/bin/ingot and is written as a standalone POSIX sh script with no external JSON parser. It reads one-key-per-line JSON package pages published in 12hrformat/copper-ingot-repo and downloads binary tarballs hosted on GitHub Releases.',
      },
      {
        type: 'p',
        text: 'Currently copper-ingot-repo indexes 274 packages across six categories: libs (124), tools (114), desktop (16), network (15), fonts (3), and hacking (2). Because Ingot never runs package maintainer scripts (postinst), payloads extract relative usr/... paths directly and record installed file manifests under /var/lib/ingot/.',
      },
      {
        type: 'note',
        text: 'Repository integrity is checked with python3 tools/index.py --check and python3 tools/audit.py, ensuring every package entry matches its exact GitHub Release asset size and SHA-256 digest.',
      },
    ],
  },
  {
    slug: 'ingot-package-management',
    category: 'Ingot',
    title: 'Ingot command reference',
    summary: 'All nine verified Ingot subcommands and unprivileged scratch-root testing.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'Installing, removing, updating, or reinstalling into / requires root via sudo. Read-only queries and scratch-root testing (with INGOT_ROOT set) run completely unprivileged.',
      },
      {
        type: 'code',
        label: 'Verified Ingot commands',
        code: 'sudo ingot install tcpdump\nsudo ingot remove tcpdump\nsudo ingot reinstall fastfetch\nsudo ingot update              # checks all installed packages\ningot inspect tcpdump          # shows installed record & files\ningot info fastfetch           # prints repo package JSON\ningot search hyprland          # searches index.json\ningot index                    # prints verified index JSON\ningot list                     # lists installed packages',
      },
      {
        type: 'code',
        label: 'Unprivileged scratch-root test',
        code: 'INGOT_REPO="https://12hrformat.github.io/copper-ingot-repo" \\\nINGOT_ROOT="$PWD/scratch" \\\nsh ingot install tcpdump',
      },
    ],
  },
  {
    slug: 'desktop-sessions',
    category: 'Desktop',
    title: 'Desktop sessions, launchers, and recovery',
    summary: 'Starting XFCE, Niri, or optional Hyprland and using copper-desktop fallback.',
    status: 'Current',
    blocks: [
      {
        type: 'p',
        text: 'Copper includes XFCE (X11) and Niri (Wayland) directly inside the ISO image. Hyprland is an optional Wayland install delivered through Ingot.',
      },
      {
        type: 'code',
        label: 'Start or inspect sessions',
        code: 'startxfce                 # XFCE (X11, included)\nstartniri                 # Niri (Wayland, included)\nsudo ingot install hyprland && starthyprland\n\n# Check components without launching:\nstartniri --check\n\n# Skip installing missing optional apps:\nstarthyprland --no',
      },
      {
        type: 'h2',
        id: 'automatic-fallback',
        text: 'Automatic fallback with copper-desktop',
      },
      {
        type: 'p',
        text: 'Run copper-desktop to try XFCE first, or pass copper-desktop niri or copper-desktop hyprland to prefer another session. If a launcher is missing or exits with status 20 through 23, copper-desktop falls back through the remaining installed launchers.',
      },
      {
        type: 'h2',
        id: 'hyprland-flags',
        text: 'Hyprland customization & low-graphics flags',
      },
      {
        type: 'p',
        text: 'Missing configuration files are copied from shipped skeletons into your home directory without overwriting existing edits. Hyprland’s ML4W-based skeleton loads ~/.config/hypr/custom.lua when present. Pass environment flags when testing under software rendering or reduced-motion preferences:',
      },
      {
        type: 'code',
        label: 'Hyprland environment flags',
        code: 'COPPER_LOW_GRAPHICS=1 starthyprland    # disables blur\nCOPPER_REDUCE_MOTION=1 starthyprland   # disables animations',
      },
    ],
  },
  {
    slug: 'building-from-source',
    category: 'Development',
    title: 'Building from source & running test gates',
    summary: 'Running iso/build.sh, inspecting the repository layout, and executing tests/.',
    status: 'Reference',
    blocks: [
      {
        type: 'p',
        text: 'The complete ISO assembly pipeline is defined under iso/ and verified by 47 shell and Python test gate scripts under tests/, covering boot, bootloader, systemd, kernel, network, Ingot security, desktop resilience, first-boot EOF/validation, and unit hardening.',
      },
      {
        type: 'code',
        label: 'Clone and build Copper Linux',
        code: 'git clone https://github.com/12hrformat/copperlinux.git\ncd copperlinux\nsudo bash iso/build.sh',
      },
      {
        type: 'code',
        label: 'Run targeted test gates',
        code: 'sh tests/desktop-resilience-gate.sh\nsh tests/ingot-gate.sh\nsh tests/systemd-gate.sh',
      },
      {
        type: 'p',
        text: 'Pull requests should explain what changed and why, note which test commands were run (and any skipped checks), update docs when behavior changes, and preserve third-party license notices in THIRD_PARTY_NOTICES.md.',
      },
    ],
  },
  {
    slug: 'faq',
    category: 'Reference',
    title: 'Frequently asked questions',
    summary: 'Direct answers on lineage, systemd, Ingot, Wi-Fi, Copper Veil, and community channels.',
    status: 'Current',
    blocks: [
      {
        type: 'h2',
        id: 'lineage',
        text: 'Is Copper Linux based on Arch, Debian, or Ubuntu?',
      },
      {
        type: 'p',
        text: 'No. Copper Linux is built independently from source with its own iso/build.sh pipeline, live initramfs, first-boot wizard, and Ingot package manager.',
      },
      {
        type: 'h2',
        id: 'init-system',
        text: 'Which init system runs as PID 1?',
      },
      {
        type: 'p',
        text: 'systemd is the only PID 1. Earlier custom init code has been removed so service supervision, sockets, Wayland seats, and desktop portals run consistently.',
      },
      {
        type: 'h2',
        id: 'veil-status',
        text: 'Is Copper Veil included in the current ISO release?',
      },
      {
        type: 'p',
        text: 'Not yet. Copper Veil is documented and built on the separate fix/copper-veil development branch and should not be treated as shipping on main until merged and released.',
      },
      {
        type: 'h2',
        id: 'license-contact',
        text: 'What license applies and how can I reach the project?',
      },
      {
        type: 'p',
        text: 'Original repository contributions are submitted under the MIT license, while upstream software and packages retain their own licenses listed in THIRD_PARTY_NOTICES.md. You can reach the project on GitHub Issues, Discord (discord.gg/qCQdxNV9Va), or by email at 12hrformat@proton.me.',
      },
    ],
  },
];
