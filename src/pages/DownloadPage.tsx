import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, AlertTriangle } from 'lucide-react';
import { Link } from '../lib/router';
import { REPO_LINKS } from '../data/site';
import {
  extractSha256FromReleaseBody,
  fetchReleases,
  formatBytes,
  formatDate,
  type GitHubRelease,
} from '../lib/github';
import { CodeBlock } from '../components/CodeBlock';

export function DownloadPage() {
  const [releases, setReleases] = useState<GitHubRelease[]>([]);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    let active = true;
    fetchReleases()
      .then((data) => {
        if (!active) return;
        setReleases(data);
        setStatus('loaded');
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const latest = releases[0] ?? null;
  const previous = releases.slice(1);
  const isoAsset =
    latest?.assets.find((a) => a.name.toLowerCase().endsWith('.iso')) ?? null;
  const checksumAsset =
    latest?.assets.find(
      (a) =>
        a.name.toLowerCase().includes('sha256') ||
        a.name.toLowerCase().endsWith('.sum')
    ) ?? null;
  const inlineSha256 = latest ? extractSha256FromReleaseBody(latest.body) : null;

  const handleCopySha = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      setCopiedHash(false);
    }
  };

  return (
    <div className="motion-settle">
      {/* Header */}
      <section className="border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-22">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#D77942]">Download portal · x86_64 ISO</p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-[#F1E8DC]">
              Download Copper Linux
            </h1>
            <p className="mt-5 text-[16px] leading-[1.72] text-[#C2BCB2]">
              Release images are retrieved dynamically from GitHub Releases so this page always reflects the newest published build rather than a static version number. Review the pre-release guidance and verify the SHA-256 checksum before booting any downloaded image.
            </p>
          </div>

          {/* Honest Pre-release Notice */}
          <div className="mt-8 flex items-start gap-3 rounded-sm border border-[#F1BA55]/40 bg-[#F1BA55]/10 p-4 text-sm leading-relaxed text-[#F5DFA9] max-w-3xl">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F1BA55]" aria-hidden="true" />
            <p>
              <strong>Experimental software notice:</strong> Current Copper Linux releases are pre-releases intended for testing inside virtual machines and on secondary hardware. Avoid deploying preview images on machines holding irreplaceable data.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Release Portal — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          {status === 'loading' && (
            <div className="py-12 text-sm text-[#484F5B]">
              Loading latest release details from GitHub Releases…
            </div>
          )}

          {status === 'error' && (
            <div className="max-w-2xl space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#101116]">
                GitHub Releases data could not be loaded automatically
              </h2>
              <p className="text-[15px] leading-relaxed text-[#353B46]">
                The GitHub API may be temporarily rate-limited or unreachable from your network. You can download the newest Copper Linux ISO, inspect SHA-256 checksums, and read full release notes directly on GitHub.
              </p>
              <a
                href={REPO_LINKS.osReleases}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#101116] px-5 py-3 text-sm font-semibold text-[#F1E8DC] transition-colors hover:bg-[#242836]"
              >
                <span>Open GitHub Releases</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}

          {status === 'loaded' && !latest && (
            <div className="max-w-2xl space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#101116]">
                No public releases were returned
              </h2>
              <p className="text-[15px] leading-relaxed text-[#353B46]">
                Check the official GitHub Releases page directly to verify the newest published builds and source tags.
              </p>
              <a
                href={REPO_LINKS.osReleases}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#101116] px-5 py-3 text-sm font-semibold text-[#F1E8DC]"
              >
                <span>Browse GitHub Releases</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}

          {status === 'loaded' && latest && (
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="text-xs font-medium text-[#545A66]">
                  {latest.prerelease ? 'Pre-release preview' : 'Published release'} · x86_64 ·{' '}
                  {formatDate(latest.published_at)}
                </div>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#101116]">
                  {latest.name || latest.tag_name}
                </h2>
                <p className="mt-3 text-sm text-[#4A505C]">
                  Tag: <span className="font-mono text-[#101116]">{latest.tag_name}</span>
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {isoAsset ? (
                    <a
                      href={isoAsset.browser_download_url}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#A85B36] px-6 py-3 text-sm font-semibold text-[#F1E8DC] transition-colors hover:bg-[#8E4A2A]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download ISO ({formatBytes(isoAsset.size)})</span>
                    </a>
                  ) : (
                    <a
                      href={latest.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#A85B36] px-6 py-3 text-sm font-semibold text-[#F1E8DC] transition-colors hover:bg-[#8E4A2A]"
                    >
                      <span>View release assets on GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {checksumAsset && (
                    <a
                      href={checksumAsset.browser_download_url}
                      className="inline-flex items-center gap-2 rounded-sm border border-[#BFAEA0] px-5 py-3 text-sm font-medium text-[#101116] transition-colors hover:bg-[#E2D5C2]"
                    >
                      <span>Download SHA-256 file</span>
                    </a>
                  )}

                  <a
                    href={latest.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#2F3540] underline underline-offset-4 hover:text-[#A85B36]"
                  >
                    <span>Release notes</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {inlineSha256 && (
                  <div className="mt-8 border-t border-[#C9BBA7] pt-5">
                    <div className="text-xs font-medium text-[#484F5B]">
                      SHA-256 checksum extracted from release notes
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <code className="overflow-x-auto rounded-sm bg-[#E2D5C2] px-3 py-2 font-mono text-xs text-[#101116]">
                        {inlineSha256}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopySha(inlineSha256)}
                        aria-label="Copy SHA-256 checksum"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#BFAEA0] text-[#101116] hover:bg-[#101116] hover:text-[#F1E8DC]"
                      >
                        {copiedHash ? (
                          <Check className="h-3.5 w-3.5 text-[#1E6F64]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-[#C9BBA7] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <h3 className="font-display text-lg font-semibold text-[#101116]">
                  Included release details
                </h3>
                <dl className="mt-4 divide-y divide-[#C9BBA7] text-sm">
                  <div className="flex justify-between py-3">
                    <dt className="text-[#545A66]">Architecture</dt>
                    <dd className="font-medium text-[#101116]">x86_64 (64-bit)</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#545A66]">Init system</dt>
                    <dd className="font-medium text-[#101116]">systemd (PID 1)</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#545A66]">Release type</dt>
                    <dd className="font-medium text-[#8C5A05]">
                      {latest.prerelease ? 'Experimental pre-release' : 'Release'}
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#545A66]">Source code</dt>
                    <dd>
                      <a
                        href={`${REPO_LINKS.os}/tree/${encodeURIComponent(latest.tag_name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#1E6F64] hover:underline"
                      >
                        Inspect tag
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Verification, VM guidance & Known Limitations — Graphite */}
      <section className="border-b border-[#262A35] bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold text-[#F1E8DC]">
                Verify and boot safely
              </h2>
              <p className="text-[15px] leading-relaxed text-[#B8B2A9]">
                Always verify the downloaded ISO checksum before loading it into a virtual machine or writing it to removable media. Virtual machines remain the most dependable way to test current pre-releases.
              </p>
              <CodeBlock
                label="Verify SHA-256 on Linux or macOS"
                code="sha256sum copper-linux-*.iso"
              />
              <CodeBlock
                label="Quick QEMU / KVM test command"
                code={`qemu-system-x86_64 -enable-kvm -m 4096 -smp 2 \\\n  -cdrom copper-linux-*.iso -boot d \\\n  -nic user,model=virtio-net-pci`}
              />
              <p className="text-xs leading-relaxed text-[#9DA4B0]">
                Need the newest build between tagged releases? Open{' '}
                <a
                  href={REPO_LINKS.osActions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D77942] underline underline-offset-2"
                >
                  GitHub Actions
                </a>
                , select the latest successful <code className="text-[#D8D1C7]">build-iso</code> workflow run, and grab <code className="text-[#D8D1C7]">copper-iso.zip</code> alongside its SHA-256 digest from Artifacts. Or build locally with <code className="text-[#D8D1C7]">sudo bash iso/build.sh</code>.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-6 lg:pl-6">
              <h2 className="font-display text-2xl font-semibold text-[#F1E8DC]">
                Known issues and minimum guidance
              </h2>
              <p className="text-[15px] leading-relaxed text-[#B8B2A9]">
                Plan on an x86_64 virtual machine or test computer with at least 2 GB of RAM for lightweight console or XFCE sessions, or 4 GB for comfortable graphical browsing. Wired Ethernet with DHCP is recommended for package testing.
              </p>
              <ul className="space-y-3 border-t border-[#262A35] pt-5 text-sm leading-relaxed text-[#C8C2B8]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#F1BA55]" aria-hidden="true" />
                  <span>Wi-Fi setup and wireless adapter firmware coverage are limited and still under active development.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#F1BA55]" aria-hidden="true" />
                  <span>A guided bare-metal disk installer is not yet complete; current builds emphasize live-boot and VM evaluation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#A995D6]" aria-hidden="true" />
                  <span>Wayland sessions (Niri and optional Hyprland) depend on graphics driver support; fall back to XFCE on X11 when virtual GPUs lack acceleration.</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/docs?article=running-in-a-vm"
                  className="text-sm font-medium text-[#8FE0D2] underline underline-offset-4 hover:text-[#F1E8DC]"
                >
                  Read the full virtual machine guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous Releases Archive — Near-Black */}
      <section className="bg-[#090B10] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#F1E8DC]">
              Previous releases
            </h2>
            <a
              href={REPO_LINKS.osReleases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#9DA4B0] hover:text-[#F1E8DC]"
            >
              <span>All releases on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {previous.length > 0 ? (
            <div className="mt-6 divide-y divide-[#20242F] border-y border-[#262A35]">
              {previous.map((rel) => (
                <div
                  key={rel.id}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="font-mono text-sm text-[#F1E8DC]">{rel.tag_name}</span>
                    <span className="mx-2 text-[#4E5566]" aria-hidden="true">·</span>
                    <span className="text-xs text-[#9DA4B0]">
                      {rel.prerelease ? 'Pre-release' : 'Release'}
                    </span>
                    <span className="mx-2 text-[#4E5566]" aria-hidden="true">·</span>
                    <span className="text-xs text-[#89919D]">
                      {formatDate(rel.published_at)}
                    </span>
                  </div>
                  <a
                    href={rel.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D77942] hover:text-[#E58F5C]"
                  >
                    <span>View notes and assets</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-[#89919D]">
              Additional historical release tags can be browsed directly on the{' '}
              <a
                href={REPO_LINKS.osReleases}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D77942] underline underline-offset-2"
              >
                GitHub Releases archive
              </a>
              .
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
