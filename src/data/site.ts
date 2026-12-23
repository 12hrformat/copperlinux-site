export const REPO_LINKS = {
  os: 'https://github.com/12hrformat/copperlinux',
  osReleases: 'https://github.com/12hrformat/copperlinux/releases',
  osIssues: 'https://github.com/12hrformat/copperlinux/issues',
  osPulls: 'https://github.com/12hrformat/copperlinux/pulls',
  osActions: 'https://github.com/12hrformat/copperlinux/actions',
  ingotRepo: 'https://github.com/12hrformat/copper-ingot-repo',
  ingotIssues: 'https://github.com/12hrformat/copper-ingot-repo/issues',
  siteRepo: 'https://github.com/12hrformat/copperlinux-site',
  siteLive: 'https://12hrformat.github.io/copperlinux-site/',
  maintainer: 'https://github.com/12hrformat',
  discord: 'https://discord.gg/qCQdxNV9Va',
  email: 'mailto:12hrformat@proton.me',
} as const;

export interface ComponentProvenance {
  layer: string;
  component: string;
  origin: 'Copper-developed' | 'Upstream software' | 'Third-party package' | 'In development';
  role: string;
  notes: string;
}

export const COMPONENT_PROVENANCE: ComponentProvenance[] = [
  {
    layer: 'Distribution & Build',
    component: 'iso/build.sh, boot entries, and CI workflows',
    origin: 'Copper-developed',
    role: 'Builds the bootable x86_64 grub-mkrescue ISO from source definitions and runs 47 automated gate tests.',
    notes: 'Automated via GitHub Actions (build-iso.yml and publish-latest-iso.yml).',
  },
  {
    layer: 'Live Init & Persistence',
    component: 'iso/live/init and overlay filesystem setup',
    origin: 'Copper-developed',
    role: 'Locates the /boot/copper-media ISO, mounts tmpfs or a labeled COPPER disk as the writable upper layer, and hands off to systemd.',
    notes: 'Rejects unsafe selectors and symlinked upper/work directories.',
  },
  {
    layer: 'Package Management',
    component: 'Ingot (POSIX sh) and copper-ingot-repo index',
    origin: 'Copper-developed',
    role: 'Installs, removes, updates, reinstalls, inspects, searches, and verifies 274 packages using SHA-256 checksums.',
    notes: 'Records manifests in /var/lib/ingot/ and supports unprivileged scratch roots via INGOT_ROOT.',
  },
  {
    layer: 'Setup & First Boot',
    component: 'copper-firstboot.c and copperinstaller',
    origin: 'Copper-developed',
    role: 'Handles initial account setup, optional persistence disk formatting, staged user administration, and network setup.',
    notes: 'copperinstaller stores staged configuration in /etc/copperinstaller.conf (mode 0600).',
  },
  {
    layer: 'Desktop Launchers',
    component: 'startxfce, startniri, starthyprland, and copper-desktop',
    origin: 'Copper-developed',
    role: 'Launches sessions from the console, copies missing skeleton configs, supports --check, and provides automatic fallback.',
    notes: 'Supports COPPER_LOW_GRAPHICS=1 and COPPER_REDUCE_MOTION=1 for Hyprland.',
  },
  {
    layer: 'Boot Visuals',
    component: 'Copper Plymouth boot theme',
    origin: 'Copper-developed',
    role: 'Renders the custom splash sequence managed by copper-plymouth systemd units.',
    notes: 'Included in the desktop preview ISO pipeline.',
  },
  {
    layer: 'Kernel',
    component: 'Linux kernel (6.12.x)',
    origin: 'Upstream software',
    role: 'Handles scheduling, memory, filesystems, namespaces, and device drivers.',
    notes: 'Verified running Linux 6.12.10 in v1.2.0-alpha.1 desktop captures.',
  },
  {
    layer: 'Init & Service Management',
    component: 'systemd (PID 1)',
    origin: 'Upstream software',
    role: 'Runs as the sole PID 1, supervising copper.target, console, DHCP, firewall, ZRAM, seatd, and desktop services.',
    notes: 'The legacy custom init fallback was removed; systemd is required to boot.',
  },
  {
    layer: 'Shell & Core Userland',
    component: 'Bash, Zsh, BusyBox, and GNU/POSIX utilities',
    origin: 'Upstream software',
    role: 'Provides interactive shells, standard system tools, and C runtime foundations.',
    notes: 'No parent distribution package database or installer stack is inherited.',
  },
  {
    layer: 'Graphical Sessions',
    component: 'XFCE (X11), Niri (Wayland), and optional Hyprland',
    origin: 'Upstream software',
    role: 'XFCE and Niri ship inside the ISO image; Hyprland is installed separately through Ingot.',
    notes: 'Run sudo ingot install hyprland, then starthyprland.',
  },
  {
    layer: 'Application Ecosystem',
    component: '274 packages in copper-ingot-repo',
    origin: 'Third-party package',
    role: 'Covers tools (114), libs (124), desktop (16), network (15), fonts (3), and hacking (2) categories.',
    notes: 'Payloads are hosted on GitHub Releases and verified against index.json and SHA-256 digests.',
  },
  {
    layer: 'Staged Privacy Architecture',
    component: 'Copper Veil (fix/copper-veil branch)',
    origin: 'In development',
    role: 'Per-domain workspaces using transient systemd units, cgroup/BPF filters, Landlock ABI 6, and a GTK 3 UI via pkexec.',
    notes: 'Developed on a separate branch; not yet merged into the default main release.',
  },
];

export interface ArchitectureLayer {
  id: string;
  label: string;
  category: 'Copper' | 'Upstream' | 'Userland';
  accent: string;
  summary: string;
  details: string[];
  originLabel: string;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'desktop',
    label: 'Desktop Sessions & Launchers',
    category: 'Upstream',
    accent: '#A995D6',
    originLabel: 'Upstream sessions with Copper launchers',
    summary:
      'XFCE and Niri ship inside the ISO image and start directly from the console via startxfce or startniri, with Hyprland available as an optional Ingot install.',
    details: [
      'Every launcher supports --check to verify components without starting a session and --no to skip optional app installs.',
      'copper-desktop tries XFCE first (or a preferred session) and automatically falls back across remaining launchers on startup failure.',
      'Hyprland supports COPPER_LOW_GRAPHICS=1 to disable blur and COPPER_REDUCE_MOTION=1 to disable animations.',
    ],
  },
  {
    id: 'ingot',
    label: 'Ingot Package Layer',
    category: 'Copper',
    accent: '#54B6A6',
    originLabel: 'Copper-developed POSIX sh tooling',
    summary:
      'Ingot is a lightweight POSIX shell package manager paired with 274 verified packages hosted in copper-ingot-repo.',
    details: [
      'Supports install, remove, update, reinstall, inspect, info, search, index, and list subcommands.',
      'Checks SHA-256 digests before unpacking payloads and records manifests under /var/lib/ingot/ without running arbitrary maintainer scripts.',
      'Works unprivileged against scratch trees when INGOT_ROOT is set, making CI verification safe and repeatable.',
    ],
  },
  {
    id: 'shell-config',
    label: 'First Boot, Installer & Overlay',
    category: 'Copper',
    accent: '#D77942',
    originLabel: 'Copper-developed components',
    summary:
      'Custom boot scripts, copper-firstboot.c, copperinstaller, and Bash/Zsh profiles manage writable live sessions and persistence.',
    details: [
      'iso/live/init locates /boot/copper-media, mounts a writable tmpfs or COPPER-labeled persistent partition, and switches root into systemd.',
      'copper-firstboot.c handles initial account creation and optional formatting of a spare disk or USB partition with explicit ERASE confirmation.',
      'copperinstaller provides a staged setup utility for users, keyboard layout, iwctl-first networking, and Ingot package selection.',
    ],
  },
  {
    id: 'init',
    label: 'systemd & Core Services',
    category: 'Upstream',
    accent: '#F1BA55',
    originLabel: 'Sole PID 1 service manager',
    summary:
      'systemd is the only PID 1 in Copper Linux. Units under iso/systemd/ coordinate console access, networking, firewall rules, ZRAM, and Plymouth.',
    details: [
      'If /lib/systemd/systemd is missing from the merged root, init stops at the rescue shell with no legacy fallback.',
      'Wired Ethernet starts in the background via copper-dhcp (BusyBox udhcpc) so cold interfaces never block boot.',
      'Recent development branches also include NetworkManager + iwd and the copper-wifi helper for wireless setup.',
    ],
  },
  {
    id: 'kernel',
    label: 'Linux Kernel & Verification',
    category: 'Userland',
    accent: '#89919D',
    originLabel: 'Upstream kernel with 47 repo test gates',
    summary:
      'Built around an upstream Linux 6.12.x kernel compiled for x86_64 and tested continuously through GitHub Actions and QEMU.',
    details: [
      '47 gate scripts in tests/ check boot, bootloader, systemd, kernel, networking, Ingot security, desktop launchers, and unit hardening.',
      'GRUB (grub-mkrescue) serves as the default bootloader across BIOS and UEFI firmware targets.',
      'Copper Linux is independent and not based on Debian, Ubuntu, Arch, or another prebuilt distribution.',
    ],
  },
];

export interface DesktopSpec {
  id: 'xfce' | 'niri' | 'hyprland';
  name: string;
  protocol: string;
  availability: string;
  launchCmd: string;
  summary: string;
  character: string;
  highlights: string[];
}

export const DESKTOP_SPECS: DesktopSpec[] = [
  {
    id: 'xfce',
    name: 'XFCE',
    protocol: 'X11',
    availability: 'Included in ISO',
    launchCmd: 'startxfce',
    summary:
      'XFCE is the approachable floating-window desktop shipped inside the Copper Linux ISO. Running on X11, it offers conventional panels, light memory usage, and reliable behavior inside virtual machines.',
    character: 'Default first fallback when running copper-desktop from the console.',
    highlights: [
      'Started directly with startxfce (pass --check to verify components first).',
      'Predictable X11 compatibility across virtualized GPUs and older hardware.',
      'Clean baseline for everyday browsing, terminal work, and file management.',
    ],
  },
  {
    id: 'niri',
    name: 'Niri',
    protocol: 'Wayland',
    availability: 'Included in ISO',
    launchCmd: 'startniri',
    summary:
      'Niri arranges windows on a scrollable horizontal strip rather than squeezing panes into narrow vertical columns. It ships directly inside the Copper Linux image alongside XFCE.',
    character: 'Ideal for developers and keyboard-focused workflows exploring Wayland.',
    highlights: [
      'Started directly with startniri (or preferred via copper-desktop niri).',
      'Verified running Niri 25.11 with kitty and fastfetch on Linux 6.12.10.',
      'Copies missing shipped skeleton configs into ~/.config without overwriting user edits.',
    ],
  },
  {
    id: 'hyprland',
    name: 'Hyprland',
    protocol: 'Wayland',
    availability: 'Optional · Install via Ingot',
    launchCmd: 'sudo ingot install hyprland && starthyprland',
    summary:
      'Hyprland is offered as an optional dynamic tiling Wayland compositor installed separately through Ingot. It ships with an ML4W-based configuration skeleton honoring ~/.config/hypr/custom.lua.',
    character: 'Best for testers who want customizable Wayland effects and driver flags.',
    highlights: [
      'Install via sudo ingot install hyprland, then launch with starthyprland.',
      'Supports COPPER_LOW_GRAPHICS=1 (disables blur) and COPPER_REDUCE_MOTION=1.',
      'Verified running Hyprland 0.57.2 with foot on Linux 6.12.10 inside VMware.',
    ],
  },
];

export interface RoadmapItem {
  id: string;
  title: string;
  area: 'Core OS' | 'Ingot' | 'Desktop' | 'Networking' | 'Security' | 'Documentation';
  status: 'Completed' | 'In progress' | 'Planned';
  summary: string;
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: 'source-pipeline',
    title: 'Independent source-built ISO pipeline and CI gates',
    area: 'Core OS',
    status: 'Completed',
    summary:
      'iso/build.sh builds an x86_64 grub-mkrescue ISO from source, backed by 47 gate scripts in tests/ and GitHub Actions workflows.',
  },
  {
    id: 'systemd-only',
    title: 'systemd-only PID 1 architecture and persistence',
    area: 'Core OS',
    status: 'Completed',
    summary:
      'Removed the legacy custom init fallback; iso/live/init mounts tmpfs or a COPPER-labeled persistent partition and hands off cleanly to systemd.',
  },
  {
    id: 'ingot-core',
    title: 'Ingot package manager and 274-package index',
    area: 'Ingot',
    status: 'Completed',
    summary:
      'Pure POSIX sh package manager with SHA-256 verification, manifest tracking in /var/lib/ingot/, and 274 packages validated by tools/index.py and tools/audit.py.',
  },
  {
    id: 'desktop-preview',
    title: 'XFCE, Niri, and optional Hyprland desktop launchers',
    area: 'Desktop',
    status: 'Completed',
    summary:
      'startxfce and startniri ship in the ISO image, optional Hyprland installs through Ingot, and copper-desktop provides automatic fallback.',
  },
  {
    id: 'copperinstaller-cli',
    title: 'copperinstaller staged setup utility',
    area: 'Core OS',
    status: 'Completed',
    summary:
      'Interactive and CLI setup helper managing staged users, keyboard layout, iwctl-first networking, and Ingot package selection via /etc/copperinstaller.conf.',
  },
  {
    id: 'wifi-support',
    title: 'Expanded Wi-Fi and hardware compatibility',
    area: 'Networking',
    status: 'In progress',
    summary:
      'Wired Ethernet via udhcpc works out of the box in v1.2.0-alpha.1. NetworkManager, iwd, and copper-wifi integration continue to be validated across physical chipsets.',
  },
  {
    id: 'copper-veil',
    title: 'Copper Veil staged privacy architecture',
    area: 'Security',
    status: 'In progress',
    summary:
      'Developed on branch fix/copper-veil: transient systemd isolation, cgroup/BPF filtering, Landlock ABI 6 execution helper, Privacy Leases, and an unprivileged GTK 3 UI via pkexec.',
  },
  {
    id: 'ingot-signing',
    title: 'Package repository signing and broader recipes',
    area: 'Ingot',
    status: 'In progress',
    summary:
      'Expanding copper-ingot-repo intake workflows (sign-ingot-repo.yml and ingot-package-intake.yml) alongside new community-submitted payloads.',
  },
  {
    id: 'bare-metal-matrix',
    title: 'Community-verified physical hardware compatibility matrix',
    area: 'Documentation',
    status: 'Planned',
    summary:
      'Collecting reproducible reports covering laptops, Wi-Fi chipsets, display scaling, and persistent USB/disk installations.',
  },
];

export interface ContributionTrack {
  id: string;
  role: string;
  focus: string;
  description: string;
  startAt: string;
}

export const CONTRIBUTION_TRACKS: ContributionTrack[] = [
  {
    id: 'c-dev',
    role: 'C and systems developers',
    focus: 'First boot and Veil helpers',
    description:
      'Work on copper-firstboot.c, the Landlock and PTY helpers in iso/veil/, and runtime hardening verified against the repository gate tests.',
    startAt: REPO_LINKS.osIssues,
  },
  {
    id: 'shell-dev',
    role: 'Shell and automation developers',
    focus: 'iso/build.sh, Ingot, and launchers',
    description:
      'Improve POSIX shell scripts including iso/live/init, ingot, copper-desktop, and the desktop launcher scripts while keeping BusyBox compatibility intact.',
    startAt: REPO_LINKS.os,
  },
  {
    id: 'pkg-maint',
    role: 'Package maintainers',
    focus: 'copper-ingot-repo',
    description:
      'Stage tarballs with usr/ paths only, upload to Releases, add one-key-per-line JSON pages under iso/copper/pkg/, and regenerate index.json with tools/index.py.',
    startAt: REPO_LINKS.ingotRepo,
  },
  {
    id: 'linux-enthusiast',
    role: 'Linux enthusiasts',
    focus: 'Evaluation and feedback',
    description:
      'Boot the latest ISO from GitHub Actions or Releases in a VM, try startxfce, startniri, or copper-desktop, and share honest usability feedback.',
    startAt: REPO_LINKS.osReleases,
  },
  {
    id: 'hw-tester',
    role: 'Hardware testers',
    focus: 'Drivers, Wi-Fi, and persistence',
    description:
      'Test live USB booting, COPPER-labeled persistent partitions, Ethernet DHCP, and iwd Wi-Fi adapters on physical laptops and desktops.',
    startAt: REPO_LINKS.osIssues,
  },
  {
    id: 'bug-reporter',
    role: 'Bug reporters',
    focus: 'Reproducible issue reports',
    description:
      'Include the release tag or workflow run, VM or hardware model, launcher --check output, and exact reproduction steps.',
    startAt: REPO_LINKS.osIssues,
  },
  {
    id: 'sec-research',
    role: 'Security researchers',
    focus: 'Verification and hardening',
    description:
      'Review SECURITY.md, boot selector validation, Ingot checksum verification, nftables rules, and Copper Veil boundary assumptions.',
    startAt: REPO_LINKS.os,
  },
  {
    id: 'docs-writer',
    role: 'Documentation writers',
    focus: 'Guides and references',
    description:
      'Keep docs/, iso/README.md, THIRD_PARTY_NOTICES.md, and website documentation synchronized with actual implementation behavior.',
    startAt: REPO_LINKS.siteRepo,
  },
  {
    id: 'ui-ux',
    role: 'UI and UX designers',
    focus: 'Website, Plymouth, and desktop themes',
    description:
      'Refine web accessibility, Plymouth boot visuals, Hyprland/Niri default configs, and readable system diagrams.',
    startAt: REPO_LINKS.siteRepo,
  },
];
