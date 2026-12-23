import { COPPER_ASSETS } from '../data/assets';

interface SystemSpecPlateProps {
  surface?: 'light' | 'dark';
}

const SPEC_ROWS = [
  { label: 'Distribution', value: 'Copper Linux (independent)' },
  { label: 'Target architecture', value: 'x86_64 (BIOS & UEFI)' },
  { label: 'Kernel in v1.2.0-alpha.1', value: 'Linux 6.12.10' },
  { label: 'Init system (sole PID 1)', value: 'systemd' },
  { label: 'Default shells', value: 'Bash & Zsh' },
  { label: 'Ingot package index', value: '274 verified packages' },
  { label: 'Included desktops', value: 'XFCE (X11), Niri (Wayland)' },
  { label: 'Optional desktop', value: 'Hyprland (via Ingot)' },
  { label: 'Automated test suite', value: '47 gate scripts in tests/' },
  { label: 'Wired networking', value: 'DHCP via copper-dhcp' },
];

export function SystemSpecPlate({ surface = 'light' }: SystemSpecPlateProps) {
  const isLight = surface === 'light';
  return (
    <figure>
      <div
        className={`overflow-hidden rounded-sm border ${
          isLight
            ? 'border-[#C4B59E] bg-[#101116] text-[#F1E8DC]'
            : 'border-[#262A35] bg-[#090B10] text-[#F1E8DC]'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#262A35] bg-[#13161E] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <img
              src={COPPER_ASSETS.logoMark.src}
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 shrink-0 object-contain mix-blend-screen"
            />
            <span className="font-display text-sm font-semibold text-[#F1E8DC]">
              Verified source snapshot
            </span>
          </div>
          <span className="font-mono text-xs text-[#89919D]">main</span>
        </div>

        <dl className="divide-y divide-[#20242F] px-5 py-1">
          {SPEC_ROWS.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt className="text-[#9DA4B0]">{row.label}</dt>
              <dd className="text-right font-mono text-[13px] text-[#F1E8DC] tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption
        className={`mt-2.5 text-xs leading-relaxed ${
          isLight ? 'text-[#545A66]' : 'text-[#89919D]'
        }`}
      >
        Verified against 12hrformat/copperlinux and 12hrformat/copper-ingot-repo.
      </figcaption>
    </figure>
  );
}
