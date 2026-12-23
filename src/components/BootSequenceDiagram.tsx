const BOOT_STAGES = [
  {
    step: '01',
    title: 'GRUB (grub-mkrescue)',
    detail: 'Loads vmlinuz and initrd.img across BIOS or UEFI firmware targets using shared boot entries.',
    accent: '#89919D',
  },
  {
    step: '02',
    title: 'Live Init & Overlay',
    detail: 'iso/live/init locates /boot/copper-media and mounts tmpfs or a COPPER-labeled persistent partition.',
    accent: '#D77942',
  },
  {
    step: '03',
    title: 'Plymouth & systemd',
    detail: 'switch_root hands off directly to /lib/systemd/systemd as the sole PID 1, bringing up copper.target and splash.',
    accent: '#F1BA55',
  },
  {
    step: '04',
    title: 'First Boot & Network',
    detail: 'copper-firstboot runs on tty1; copper-dhcp (udhcpc) raises Ethernet in the background alongside iwd/NetworkManager.',
    accent: '#54B6A6',
  },
  {
    step: '05',
    title: 'Console & Launchers',
    detail: 'Log into Bash or Zsh and launch startxfce, startniri, starthyprland (optional), or copper-desktop fallback.',
    accent: '#A995D6',
  },
];

export function BootSequenceDiagram() {
  return (
    <div className="rounded-sm border border-[#262A35] bg-[#090B10] p-6 sm:p-8">
      <div className="grid gap-6 md:grid-cols-5 md:gap-4">
        {BOOT_STAGES.map((stage, index) => (
          <div key={stage.step} className="relative flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className="font-mono text-xs tabular-nums"
                style={{ color: stage.accent }}
              >
                {stage.step}
              </span>
              <span
                className="h-[2px] flex-1"
                style={{ backgroundColor: stage.accent, opacity: 0.7 }}
                aria-hidden="true"
              />
              {index < BOOT_STAGES.length - 1 && (
                <span className="hidden text-xs text-[#6B7280] md:inline" aria-hidden="true">
                  →
                </span>
              )}
            </div>
            <h4 className="mt-4 font-display text-sm font-semibold text-[#F1E8DC]">
              {stage.title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#9DA4B0]">
              {stage.detail}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 border-t border-[#262A35] pt-4 text-xs leading-relaxed text-[#89919D]">
        Verified against iso/live/init and SECURITY.md: systemd is the only PID 1 (the legacy custom init fallback was removed). If /lib/systemd/systemd is missing from the merged root, init stops at the rescue shell.
      </p>
    </div>
  );
}
