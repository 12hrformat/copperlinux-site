export interface IngotPackageEntry {
  name: string;
  category: 'tools' | 'libs' | 'desktop' | 'network' | 'fonts' | 'hacking';
  summary: string;
  installCmd: string;
  notes: string;
}

export const INGOT_CATEGORY_COUNTS: Record<string, number> = {
  All: 274,
  tools: 114,
  libs: 124,
  desktop: 16,
  network: 15,
  fonts: 3,
  hacking: 2,
};

export const INGOT_CATEGORIES = [
  'All',
  'tools',
  'libs',
  'desktop',
  'network',
  'fonts',
  'hacking',
] as const;

/**
 * Representative real packages verified directly from
 * 12hrformat/copper-ingot-repo/iso/copper/pkg/index.json (274 total entries).
 */
export const INGOT_REFERENCE_PACKAGES: IngotPackageEntry[] = [
  {
    name: 'firefox',
    category: 'tools',
    summary: 'Open-source web browser packaged for graphical XFCE, Niri, and Hyprland sessions.',
    installCmd: 'sudo ingot install firefox',
    notes: 'Published inside the tools category in index.json.',
  },
  {
    name: 'copperinstaller',
    category: 'tools',
    summary: 'Copper Linux’s staged setup utility for users, keyboard layout, iwctl Wi-Fi, and Ingot packages.',
    installCmd: 'sudo ingot install copperinstaller',
    notes: 'Saves configuration to /etc/copperinstaller.conf (mode 0600).',
  },
  {
    name: 'fastfetch',
    category: 'tools',
    summary: 'System information tool displaying Copper Linux version, kernel, compositor, and overlay usage.',
    installCmd: 'sudo ingot install fastfetch',
    notes: 'Featured in the official Niri and Hyprland screenshots.',
  },
  {
    name: 'hyprland',
    category: 'desktop',
    summary: 'Optional Wayland compositor package paired with ML4W-based config defaults.',
    installCmd: 'sudo ingot install hyprland',
    notes: 'Launch afterward using starthyprland.',
  },
  {
    name: 'hyprland-def-config',
    category: 'desktop',
    summary: 'Default configuration files for the optional Hyprland desktop session.',
    installCmd: 'sudo ingot install hyprland-def-config',
    notes: 'Supports ~/.config/hypr/custom.lua overrides.',
  },
  {
    name: 'nautilus',
    category: 'desktop',
    summary: 'Graphical file manager for browsing local files and removable media.',
    installCmd: 'sudo ingot install nautilus',
    notes: 'Integrates across Wayland and X11 desktop sessions.',
  },
  {
    name: 'foot',
    category: 'desktop',
    summary: 'Lightweight Wayland terminal emulator featured in the Hyprland preview capture.',
    installCmd: 'sudo ingot install foot',
    notes: 'Low memory footprint tailored for tiling compositors.',
  },
  {
    name: 'code',
    category: 'tools',
    summary: 'Visual Studio Code editor package for software development inside desktop sessions.',
    installCmd: 'sudo ingot install code',
    notes: 'Available directly from copper-ingot-repo.',
  },
  {
    name: 'btop',
    category: 'tools',
    summary: 'Interactive terminal resource monitor for CPU, memory, disk, and process inspection.',
    installCmd: 'sudo ingot install btop',
    notes: 'Useful alongside fastfetch during VM and driver testing.',
  },
  {
    name: 'bat',
    category: 'tools',
    summary: 'Syntax-aware file viewer complementing standard command-line paging tools.',
    installCmd: 'sudo ingot install bat',
    notes: 'Helpful when inspecting configs and shell scripts.',
  },
  {
    name: 'curl',
    category: 'tools',
    summary: 'HTTP/HTTPS command-line transfer tool used for fetching archives and testing connectivity.',
    installCmd: 'sudo ingot install curl',
    notes: 'Also used to upload large payloads to GitHub Releases.',
  },
  {
    name: 'discord',
    category: 'network',
    summary: 'Community chat client packaged in the network category.',
    installCmd: 'sudo ingot install discord',
    notes: 'Requires an active graphical session and network link.',
  },
  {
    name: 'openssh-client',
    category: 'network',
    summary: 'SSH client utilities for remote login and Git repository authentication.',
    installCmd: 'sudo ingot install openssh-client',
    notes: 'Paired separately with openssh-server in the index.',
  },
  {
    name: 'tcpdump',
    category: 'network',
    summary: 'Command-line packet analyzer used for diagnosing DHCP and network behavior.',
    installCmd: 'sudo ingot install tcpdump',
    notes: 'Documented as the scratch-root verification example in copper-ingot-repo.',
  },
  {
    name: 'nftables',
    category: 'network',
    summary: 'Modern Linux packet-filtering framework supporting Copper firewall rules.',
    installCmd: 'sudo ingot install nftables',
    notes: 'Used with copper-firewall systemd configuration.',
  },
  {
    name: 'nmap',
    category: 'hacking',
    summary: 'Network discovery and port-scanning utility in the hacking category.',
    installCmd: 'sudo ingot install nmap',
    notes: 'Included alongside john for authorized security testing.',
  },
  {
    name: 'fonts-noto-extra',
    category: 'fonts',
    summary: 'Extended Noto typeface coverage supporting international scripts and symbols.',
    installCmd: 'sudo ingot install fonts-noto-extra',
    notes: 'One of three font bundles indexed in copper-ingot-repo.',
  },
  {
    name: 'nerd-fonts-symbols',
    category: 'fonts',
    summary: 'Icon glyph font for Wayland status bars, terminals, and editors.',
    installCmd: 'sudo ingot install nerd-fonts-symbols',
    notes: 'Pairs cleanly with kitty, foot, and waybar layouts.',
  },
  {
    name: 'libaquamarine15',
    category: 'libs',
    summary: 'Rendering backend library supporting modern Wayland compositor packages.',
    installCmd: 'sudo ingot install libaquamarine15',
    notes: 'One of 124 runtime library payloads resolved by Ingot.',
  },
  {
    name: '7zip',
    category: 'tools',
    summary: 'High-compression file archiver for extracting and packaging archives.',
    installCmd: 'sudo ingot install 7zip',
    notes: 'Verified payload naming handles encoded release characters.',
  },
];

export interface TerminalScenario {
  command: string;
  description: string;
  output: string[];
}

export const INGOT_TERMINAL_SCENARIOS: TerminalScenario[] = [
  {
    command: 'sudo ingot install tcpdump',
    description: 'Fetch package JSON, verify SHA-256, resolve libpcap, and unpack into /.',
    output: [
      'ingot: fetching index from copper-ingot-repo',
      'ingot: verifying SHA-256 for libpcap payload... ok',
      'ingot: installed libpcap',
      'ingot: verifying SHA-256 for tcpdump payload... ok',
      'ingot: installed tcpdump',
      'manifest recorded under /var/lib/ingot/',
    ],
  },
  {
    command: 'ingot search hyprland',
    description: 'Search the verified package index JSON by keyword.',
    output: [
      'hyprland              desktop',
      'hyprland-def-config   desktop',
      'hyprland-guiutils     desktop',
      'hyprland-runtime-libs libs',
    ],
  },
  {
    command: 'ingot info fastfetch',
    description: 'Print the package’s JSON definition directly from copper-ingot-repo.',
    output: [
      '{',
      '  "name": "fastfetch",',
      '  "category": "tools",',
      '  "url": "https://github.com/12hrformat/copper-ingot-repo/releases/download/payloads-v1/...",',
      '  "sha256": "<64-char verified hex digest>",',
      '  "depends": [...]',
      '}',
    ],
  },
  {
    command: 'ingot list',
    description: 'List packages currently recorded in /var/lib/ingot/ along with their versions.',
    output: [
      'Reading local manifests in /var/lib/ingot/...',
      'fastfetch',
      'libpcap',
      'tcpdump',
    ],
  },
  {
    command: 'sudo ingot update',
    description: 'Reinstall any installed package whose upstream payload hash changed.',
    output: [
      'Checking installed package records against copper-ingot-repo...',
      'Comparing recorded SHA-256 digests with remote package JSON',
      'All installed packages match the current repository index.',
    ],
  },
];
