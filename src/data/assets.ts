import { assetUrl } from '../lib/assets';

export const COPPER_ASSETS = {
  logoMark: {
    src: assetUrl('/assets/aistudio/IMG_20261224_001555_f64ca9fd.jpg'),
    alt: 'Official Copper Linux C emblem',
  },
  wordmarkBanner: {
    src: assetUrl('/assets/aistudio/IMG_20261224_001610_9286d01a.jpg'),
    alt: 'Copper Linux official logo and wordmark lockup on black background',
    caption: 'Official Copper Linux emblem and title lockup.',
  },
  desktopWallpaper: {
    src: assetUrl('/assets/repo/ss3.png'),
    alt: 'Copper Linux desktop displaying the burnished copper and oxidized teal emblem over dark stone texture',
    caption: 'Actual capture — Copper Linux desktop wallpaper and status bar inside Niri.',
  },
  niriCleanShot: {
    src: assetUrl('/assets/repo/ss1.png'),
    alt: 'Copper Linux 1.2.0-alpha.1 running Niri 25.11 with fastfetch showing Linux kernel 6.12.10 and overlay disk',
    caption: 'Actual capture — Copper Linux 1.2.0-alpha.1 running Niri 25.11 (Wayland) on Linux 6.12.10.',
  },
  desktopXfce: {
    src: assetUrl('/src/assets/images/desktop_xfce_concept_1798047116082.jpg'),
    alt: 'Concept visualization of a structured desktop monitor displaying dark charcoal workspace panels with copper accents',
    caption: 'Concept visual — Structured panel workflow representing the XFCE desktop session on X11 (replace with a live XFCE screenshot when available).',
  },
  desktopNiri: {
    src: assetUrl('/assets/aistudio/IMG_20261224_001725_e550b986.jpg'),
    alt: 'Copper Linux 1.2.0 running the Niri 25.11 Wayland compositor with kitty terminal and fastfetch displaying Linux kernel 6.12.10',
    caption: 'Actual capture — Copper Linux 1.2.0 running Niri 25.11 (Wayland) on Linux 6.12.10 inside VMware, showing kitty and fastfetch.',
  },
  desktopHyprland: {
    src: assetUrl('/assets/aistudio/IMG_20261224_001710_592787a4.jpg'),
    alt: 'Copper Linux 1.2.0-alpha.1 running Hyprland 0.57.2 Wayland compositor with foot terminal and system information overlay',
    caption: 'Actual capture — Copper Linux 1.2.0-alpha.1 testing the optional Hyprland 0.57.2 (Wayland) session on Linux 6.12.10 inside VMware.',
  },
} as const;
