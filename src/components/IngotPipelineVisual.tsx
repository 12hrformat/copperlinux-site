const STEPS = [
  {
    step: '01',
    title: 'Package JSON & index.json',
    detail: 'Reads one-key-per-line metadata from copper-ingot-repo (274 entries validated by tools/index.py).',
    accent: '#54B6A6',
  },
  {
    step: '02',
    title: 'Dependency resolution',
    detail: 'Walks declared depends entries recursively before unpacking the target package tarball.',
    accent: '#D77942',
  },
  {
    step: '03',
    title: 'SHA-256 verification',
    detail: 'Checks downloaded GitHub Release payload bytes against the recorded 64-character SHA-256 hash.',
    accent: '#F1BA55',
  },
  {
    step: '04',
    title: 'Manifest tracking (no postinst)',
    detail: 'Extracts usr/... paths safely and saves installed file lists in /var/lib/ingot/ without maintainer scripts.',
    accent: '#A995D6',
  },
];

export function IngotPipelineVisual() {
  return (
    <figure>
      <div className="rounded-sm border border-[#262A35] bg-[#090B10] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#20242F] pb-3">
          <span className="font-mono text-xs text-[#54B6A6]">ingot install flow (POSIX sh)</span>
          <span className="font-mono text-xs text-[#89919D]">274 packages</span>
        </div>

        <ol className="mt-5 space-y-4">
          {STEPS.map((item, idx) => (
            <li key={item.step} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm font-mono text-[11px] font-medium text-[#090B10]"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.step}
                </span>
                {idx < STEPS.length - 1 && (
                  <span
                    className="my-1 w-[1px] flex-1 bg-[#2B303E]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="pb-2">
                <div className="font-display text-sm font-semibold text-[#F1E8DC]">
                  {item.title}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#9DA4B0]">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-[#89919D]">
        Verified against iso/rootfs-overlay/usr/bin/ingot and copper-ingot-repo/README.md.
      </figcaption>
    </figure>
  );
}
