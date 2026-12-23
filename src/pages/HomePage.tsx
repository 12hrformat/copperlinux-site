import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../lib/router';
import { COPPER_ASSETS } from '../data/assets';
import { DESKTOP_SPECS, REPO_LINKS } from '../data/site';
import { fetchReleases, formatDate, type GitHubRelease } from '../lib/github';
import { MediaFrame } from '../components/MediaFrame';
import { IngotTerminal } from '../components/IngotTerminal';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { SystemSpecPlate } from '../components/SystemSpecPlate';
import { IngotPipelineVisual } from '../components/IngotPipelineVisual';
import { LiquidLogoVideo } from '../components/LiquidLogoVideo';

export function HomePage() {
  const [selectedDesktop, setSelectedDesktop] = useState<'xfce' | 'niri' | 'hyprland'>('niri');
  const [latestRelease, setLatestRelease] = useState<GitHubRelease | null>(null);
  const [releaseState, setReleaseState] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    fetchReleases()
      .then((releases) => {
        if (!active) return;
        if (releases.length > 0) {
          setLatestRelease(releases[0]);
          setReleaseState('loaded');
        } else {
          setReleaseState('fallback');
        }
      })
      .catch(() => {
        if (active) setReleaseState('fallback');
      });
    return () => {
      active = false;
    };
  }, []);

  const currentDesktop =
    DESKTOP_SPECS.find((d) => d.id === selectedDesktop) ?? DESKTOP_SPECS[0];

  return (
    <div className="motion-settle">
      {/* 1. Hero — Deep Obsidian Graphite */}
      <section className="relative overflow-hidden border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#D77942]">
                Independent open-source operating system · x86_64
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#F1E8DC]">
                An independent Linux distribution built from source
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#C2BCB2]">
                Copper Linux is an open-source operating system developed independently rather than derived from an existing distribution. It brings together a source-built core, a custom package manager named Ingot, and an open development process designed for people who want a clear view of how their system works.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  to="/download"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-[#D77942] px-6 py-3 text-sm font-semibold text-[#101116] transition-colors hover:bg-[#E58F5C]"
                >
                  <span>Download Copper Linux</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/copper"
                  className="whitespace-nowrap border-b border-[#4E5566] py-1 text-sm font-medium text-[#F1E8DC] transition-colors hover:border-[#D77942] hover:text-[#E58F5C]"
                >
                  Explore the project
                </Link>
                <a
                  href={REPO_LINKS.os}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap py-1 text-sm font-medium text-[#9DA4B0] transition-colors hover:text-[#F1E8DC]"
                >
                  <span>View source code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              <LiquidLogoVideo caption="Animated Copper Linux emblem from copperlinux-site." />
            </div>
          </div>

          {/* Quiet factual overview row below hero split */}
          <dl className="mt-14 grid gap-6 border-t border-[#262A35] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-[#89919D]">Lineage</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F1E8DC]">
                Built independently from source
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#89919D]">Ingot package index</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F1E8DC] tabular-nums">
                274 SHA-256 verified packages
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#89919D]">Included desktops</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F1E8DC]">
                XFCE (X11), Niri (Wayland)
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#89919D]">Automated verification</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F1BA55] tabular-nums">
                47 test gates · Pre-release
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Warm Ivory Editorial Section — What is Copper & Why it Exists */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116] drafting-grid-light">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SystemSpecPlate surface="light" />
            </div>

            <div className="editorial-prose space-y-5 lg:col-span-7 lg:pl-6">
              <p className="text-sm font-semibold text-[#A85B36]">
                Understanding the project
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight text-[#101116]">
                What Copper Linux is and why it is built independently
              </h2>
              <p className="text-[16px] text-[#2F3540]">
                Many Linux distributions begin by modifying an established parent such as Debian, Ubuntu, or Arch Linux, inheriting its package format, configuration conventions, and release assumptions. Copper Linux takes a slower and more deliberate route by compiling an x86_64 operating system directly from upstream source components alongside its own integration scripts and package tooling.
              </p>
              <p className="text-[16px] text-[#2F3540]">
                This approach does not mean rewriting mature upstream software from scratch. Instead, Copper relies on proven components where appropriate—such as the Linux kernel, systemd as PID 1 in the current desktop branch, XFCE, and Niri—while focusing its original engineering on Ingot, build reproducibility, desktop setup, and readable technical documentation.
              </p>
              <div className="pt-2">
                <Link
                  to="/copper"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#A85B36] transition-colors hover:text-[#101116]"
                >
                  <span>Read the full project overview</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What makes Copper distinct — Numbered Hairline Ledger (Muted Ivory) */}
      <section className="border-b border-[#D2C5B2] bg-[#E6DAC8] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold tracking-tight text-[#101116]">
              Guiding engineering decisions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F4552]">
              Rather than pursuing every desktop feature simultaneously, Copper Linux centers its current work on three practical foundations that can be inspected directly in source control.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#C4B59E] border-y border-[#C4B59E]">
            <article className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
              <div className="font-mono text-sm font-medium text-[#A85B36] md:col-span-1">
                01
              </div>
              <h3 className="font-display text-xl font-semibold text-[#101116] md:col-span-4">
                Source-built core without a parent base
              </h3>
              <p className="text-[15px] leading-relaxed text-[#353B46] md:col-span-7">
                Assembly scripts and package definitions live openly inside the main repository, allowing contributors to trace how upstream sources become a bootable live ISO rather than unpacking opaque binaries from another distribution.
              </p>
            </article>

            <article className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
              <div className="font-mono text-sm font-medium text-[#1E6F64] md:col-span-1">
                02
              </div>
              <h3 className="font-display text-xl font-semibold text-[#101116] md:col-span-4">
                Verifiable package management with Ingot
              </h3>
              <p className="text-[15px] leading-relaxed text-[#353B46] md:col-span-7">
                Ingot handles package discovery, dependency resolution, installation, updates, and removal from copper-ingot-repo while checking downloaded archives against SHA-256 checksums before unpacking files onto disk.
              </p>
            </article>

            <article className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
              <div className="font-mono text-sm font-medium text-[#5B468E] md:col-span-1">
                03
              </div>
              <h3 className="font-display text-xl font-semibold text-[#101116] md:col-span-4">
                Candid reporting of progress and limits
              </h3>
              <p className="text-[15px] leading-relaxed text-[#353B46] md:col-span-7">
                Current releases are explicitly marked as experimental pre-releases. Wired Ethernet works cleanly in virtual machines, while broader Wi-Fi support, bare-metal installation tooling, and optional Hyprland testing remain ongoing work.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Meet Ingot — Graphite with Oxidized Teal Accent */}
      <section className="border-b border-[#262A35] bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#54B6A6]">
                Native package manager
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight text-[#F1E8DC]">
                Meet Ingot
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#B8B2A9]">
                Ingot is Copper Linux’s own package manager, built to keep software installation straightforward and inspectable. Every operation connects to the public copper-ingot-repo index, resolves declared dependencies, and verifies archive integrity with SHA-256 checksums.
              </p>

              <div className="mt-8">
                <IngotPipelineVisual />
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  to="/ingot"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#54B6A6] px-5 py-2.5 text-sm font-semibold text-[#090B10] transition-colors hover:bg-[#73C7B8]"
                >
                  <span>Explore Ingot & packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={REPO_LINKS.ingotRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#B4BAC4] transition-colors hover:text-[#F1E8DC]"
                >
                  <span>Package repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-6">
              <IngotTerminal compact />
              <p className="mt-5 text-sm leading-relaxed text-[#9DA4B0]">
                The interactive preview above demonstrates the primary commands verified in the current release documentation: refreshing the local index, searching for available software, and installing packages with integrity verification. Visit the dedicated Ingot page to browse common package entries and inspect repository contents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Desktop Experience — Near-Black with Lavender & Copper */}
      <section className="border-b border-[#262A35] bg-[#090B10] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#A995D6]">
                Desktop environment options
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight text-[#F1E8DC]">
                Two distinct sessions ready on first boot
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#B4BAC4]">
                Copper Linux desktop previews allow you to choose between a familiar X11 desktop and a scrollable-tiling Wayland compositor during setup. Hyprland remains available as an optional environment under active testing.
              </p>
            </div>

            {/* Interactive session switcher */}
            <div
              className="inline-flex shrink-0 flex-wrap items-center rounded-sm border border-[#262A35] bg-[#13161E] p-1"
              role="tablist"
              aria-label="Preview desktop session"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedDesktop === 'niri'}
                onClick={() => setSelectedDesktop('niri')}
                className={`whitespace-nowrap rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                  selectedDesktop === 'niri'
                    ? 'bg-[#54B6A6] text-[#090B10]'
                    : 'text-[#B4BAC4] hover:text-[#F1E8DC]'
                }`}
              >
                Niri · Wayland
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedDesktop === 'xfce'}
                onClick={() => setSelectedDesktop('xfce')}
                className={`whitespace-nowrap rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                  selectedDesktop === 'xfce'
                    ? 'bg-[#D77942] text-[#101116]'
                    : 'text-[#B4BAC4] hover:text-[#F1E8DC]'
                }`}
              >
                XFCE · X11
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedDesktop === 'hyprland'}
                onClick={() => setSelectedDesktop('hyprland')}
                className={`whitespace-nowrap rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                  selectedDesktop === 'hyprland'
                    ? 'bg-[#A995D6] text-[#101116]'
                    : 'text-[#B4BAC4] hover:text-[#F1E8DC]'
                }`}
              >
                Hyprland · Testing
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <MediaFrame
                src={
                  selectedDesktop === 'niri'
                    ? COPPER_ASSETS.desktopNiri.src
                    : selectedDesktop === 'hyprland'
                    ? COPPER_ASSETS.desktopHyprland.src
                    : COPPER_ASSETS.desktopXfce.src
                }
                alt={
                  selectedDesktop === 'niri'
                    ? COPPER_ASSETS.desktopNiri.alt
                    : selectedDesktop === 'hyprland'
                    ? COPPER_ASSETS.desktopHyprland.alt
                    : COPPER_ASSETS.desktopXfce.alt
                }
                caption={
                  selectedDesktop === 'niri'
                    ? COPPER_ASSETS.desktopNiri.caption
                    : selectedDesktop === 'hyprland'
                    ? COPPER_ASSETS.desktopHyprland.caption
                    : COPPER_ASSETS.desktopXfce.caption
                }
                aspectClass="aspect-[16/9]"
                surface="dark"
              />
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="text-xs font-medium text-[#9DA4B0]">
                {currentDesktop.protocol} · {currentDesktop.availability}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F1E8DC]">
                {currentDesktop.name}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#C2BCB2]">
                {currentDesktop.summary}
              </p>
              <ul className="space-y-2.5 border-t border-[#262A35] pt-5 text-sm text-[#D6CFC5]">
                {currentDesktop.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px]"
                      style={{
                        backgroundColor:
                          selectedDesktop === 'niri'
                            ? '#54B6A6'
                            : selectedDesktop === 'hyprland'
                            ? '#A995D6'
                            : '#D77942',
                      }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-sm border border-[#262A35] bg-[#13161E] px-3.5 py-2.5 font-mono text-xs text-[#8FE0D2]">
                $ {currentDesktop.launchCmd}
              </div>
              <p className="border-t border-[#262A35] pt-4 text-xs leading-relaxed text-[#89919D]">
                Run <code className="text-[#D6CFC5]">copper-desktop</code> from the console for automatic fallback across installed sessions, or append <code className="text-[#D6CFC5]">--check</code> to any launcher to inspect its dependencies first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. System Architecture — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold text-[#A85B36]">
              System architecture
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight text-[#101116]">
              Clear separation between Copper components and upstream software
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F4552]">
              Select any layer below to inspect its role in the current desktop distribution and see whether it is developed inside Copper Linux or integrated from upstream open-source projects.
            </p>
          </div>
          <ArchitectureDiagram surface="light" />
        </div>
      </section>

      {/* 7. Latest Release & Transparency — Deep Graphite */}
      <section className="border-b border-[#262A35] bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#F1BA55]">
                Current release status
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
                {releaseState === 'loaded' && latestRelease
                  ? latestRelease.name || latestRelease.tag_name
                  : 'Experimental pre-release branch'}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#B8B2A9]">
                {releaseState === 'loaded' && latestRelease
                  ? `Published on ${formatDate(latestRelease.published_at)} via GitHub Releases. This build is marked as ${latestRelease.prerelease ? 'a pre-release preview intended for testing and feedback' : 'a published release'}.`
                  : 'Latest release artifacts, checksums, and ISO downloads are served dynamically from GitHub Releases on the Download page. Because builds evolve rapidly, visit the download portal or repository directly for the newest published tag.'}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  to="/download"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D77942] px-5 py-2.5 text-sm font-semibold text-[#101116] transition-colors hover:bg-[#E58F5C]"
                >
                  <span>Go to Download portal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/track"
                  className="text-sm font-medium text-[#C8C2B8] underline underline-offset-4 decoration-[#4E5566] transition-colors hover:text-[#F1E8DC] hover:decoration-[#D77942]"
                >
                  Inspect project tracker
                </Link>
              </div>
            </div>

            <div className="border-t border-[#262A35] pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="text-sm font-medium text-[#54B6A6]">
                Developed in public
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
                Contribute to the next iteration
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#B8B2A9]">
                Copper Linux progresses through open source code, public issue tracking, and reproducible virtual machine testing. Whether you write C and shell tooling, maintain Ingot package recipes, clarify documentation, or report Wi-Fi behavior on real laptops, your observations directly guide the roadmap.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  to="/contribute"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#3B404F] px-5 py-2.5 text-sm font-medium text-[#F1E8DC] transition-colors hover:border-[#54B6A6] hover:text-[#8FE0D2]"
                >
                  <span>See how to contribute</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/docs"
                  className="text-sm font-medium text-[#C8C2B8] underline underline-offset-4 decoration-[#4E5566] transition-colors hover:text-[#F1E8DC] hover:decoration-[#54B6A6]"
                >
                  Read documentation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
