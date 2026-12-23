import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { COPPER_ASSETS } from '../data/assets';
import { COMPONENT_PROVENANCE, DESKTOP_SPECS } from '../data/site';
import { MediaFrame } from '../components/MediaFrame';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { BootSequenceDiagram } from '../components/BootSequenceDiagram';
import { SystemSpecPlate } from '../components/SystemSpecPlate';

const ORIGIN_COLOR: Record<string, string> = {
  'Copper-developed': 'text-[#D77942]',
  'Upstream software': 'text-[#54B6A6]',
  'Third-party package': 'text-[#A995D6]',
  'In development': 'text-[#F1BA55]',
};

export function CopperPage() {
  return (
    <div className="motion-settle">
      {/* Page header — Deep Graphite */}
      <section className="border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-22">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#D77942]">Project overview</p>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-[#F1E8DC]">
                Copper Linux architecture, philosophy, and current scope
              </h1>
              <p className="mt-5 text-[16px] leading-[1.72] text-[#C2BCB2]">
                Copper Linux is an independent x86_64 Linux distribution compiled from upstream source code rather than remixed from an existing operating system. Every build script, systemd unit, desktop launcher, and package manifest lives openly on GitHub.
              </p>
            </div>
            <div className="lg:col-span-6">
              <MediaFrame
                src={COPPER_ASSETS.desktopWallpaper.src}
                alt={COPPER_ASSETS.desktopWallpaper.alt}
                caption={COPPER_ASSETS.desktopWallpaper.caption}
                aspectClass="aspect-[16/9]"
                surface="dark"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & independence — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="editorial-prose space-y-5 lg:col-span-7">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
                Independence without reinventing every layer
              </h2>
              <p className="text-[16px] text-[#2F3540]">
                Building a distribution independently means taking direct responsibility for how the kernel, userland libraries, init configuration, package database, and desktop sessions are assembled into a bootable image. Copper Linux does not pull binary packages or installers from Arch Linux, Debian, Ubuntu, or Fedora.
              </p>
              <p className="text-[16px] text-[#2F3540]">
                At the same time, responsible systems engineering builds on proven open-source foundations. Upstream projects such as the Linux kernel, GNU utilities, systemd, XFCE, and Niri represent decades of collective maintenance. Copper Linux integrates those upstream components transparently while focusing its original code on build scripts, desktop configuration, shell tooling, boot theming, and the Ingot package manager.
              </p>
              <p className="text-[16px] text-[#2F3540]">
                For beginners, this means exploring a straightforward Linux system where configuration and documentation explain what is actually running. For experienced developers, it means the entire assembly chain can be read, forked, and modified in public repositories without hidden distribution magic.
              </p>
            </div>

            <div className="lg:col-span-5">
              <SystemSpecPlate surface="light" />
            </div>
          </div>
        </div>
      </section>

      {/* Component Provenance Table — Graphite */}
      <section className="border-b border-[#262A35] bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
              Component ownership and provenance
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#B8B2A9]">
              To maintain clear technical accuracy, the table below separates software written specifically for Copper Linux from upstream projects, third-party packages, and work that remains planned.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border-t border-[#262A35]">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#262A35] text-xs font-medium text-[#89919D]">
                  <th className="py-3.5 pr-6">System layer</th>
                  <th className="py-3.5 pr-6">Component</th>
                  <th className="py-3.5 pr-6">Origin</th>
                  <th className="py-3.5">Role and notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#20242F]">
                {COMPONENT_PROVENANCE.map((row) => (
                  <tr key={row.component} className="align-top">
                    <td className="py-4 pr-6 font-medium text-[#D8D1C7] whitespace-nowrap">
                      {row.layer}
                    </td>
                    <td className="py-4 pr-6 font-medium text-[#F1E8DC]">
                      {row.component}
                    </td>
                    <td className={`py-4 pr-6 text-xs font-medium whitespace-nowrap ${ORIGIN_COLOR[row.origin]}`}>
                      {row.origin}
                    </td>
                    <td className="py-4 text-[#A6ACB6] leading-relaxed">
                      <span>{row.role}</span>{' '}
                      <span className="text-[#808794]">{row.notes}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Architecture Diagram — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
              Layered system overview
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F4552]">
              Select a layer to inspect how the kernel, systemd service supervision, Copper utilities, Ingot package management, and desktop sessions interact during normal operation.
            </p>
          </div>
          <ArchitectureDiagram surface="light" />
        </div>
      </section>

      {/* Boot Sequence & Desktop Options — Near-Black */}
      <section className="border-b border-[#262A35] bg-[#090B10] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
              Boot sequence and initialization
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#B4BAC4]">
              Current desktop preview builds boot from firmware directly into the Linux kernel, overlay root filesystem, Plymouth visual sequence, and systemd as PID 1 before presenting session choices.
            </p>
          </div>
          <BootSequenceDiagram />

          <div className="mt-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
                Desktop options and availability
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#B4BAC4]">
                XFCE and Niri are available in current desktop previews. Hyprland remains an optional Wayland compositor undergoing evaluation rather than a default selection.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {DESKTOP_SPECS.map((desktop) => {
                const capture =
                  desktop.id === 'niri'
                    ? COPPER_ASSETS.desktopNiri
                    : desktop.id === 'hyprland'
                    ? COPPER_ASSETS.desktopHyprland
                    : COPPER_ASSETS.desktopXfce;
                return (
                  <article
                    key={desktop.id}
                    className="flex flex-col border-t border-[#2D3240] pt-6"
                  >
                    <div className="text-xs font-medium text-[#9DA4B0]">
                      {desktop.protocol} · {desktop.availability}
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F1E8DC]">
                      {desktop.name}
                    </h3>
                    <div className="mt-4">
                      <MediaFrame
                        src={capture.src}
                        alt={capture.alt}
                        aspectClass="aspect-[16/9]"
                        surface="dark"
                      />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#B8B2A9]">
                      {desktop.summary}
                    </p>
                    <code className="mt-4 block rounded-sm border border-[#262A35] bg-[#13161E] px-3 py-2 font-mono text-xs text-[#8FE0D2]">
                      $ {desktop.launchCmd}
                    </code>
                    <p className="mt-4 pt-4 border-t border-[#1F232E] text-xs leading-relaxed text-[#89919D]">
                      {desktop.character}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Hardware Support, Status & Limitations — Muted Ivory */}
      <section className="bg-[#E6DAC8] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#101116]">
                Hardware support and networking
              </h2>
              <p className="text-[15px] leading-relaxed text-[#353B46]">
                Copper Linux currently targets 64-bit x86_64 systems. Virtual machines running under QEMU, KVM, or VirtualBox provide the most predictable environment for evaluating desktop sessions and package installation.
              </p>
              <p className="text-[15px] leading-relaxed text-[#353B46]">
                Wired Ethernet configured through DHCP is the reliable networking baseline. Wireless networking relies on hardware-specific drivers and firmware, so Wi-Fi setup across physical laptops remains incomplete and actively worked on.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#101116]">
                Goals and current limitations
              </h2>
              <p className="text-[15px] leading-relaxed text-[#353B46]">
                Short-term development focuses on reliable desktop session integration, expanding Ingot package coverage, improving documentation accuracy, and documenting reproducible bare-metal test results from contributors.
              </p>
              <p className="text-[15px] leading-relaxed text-[#353B46]">
                Copper Linux should not yet be treated as a stable production desktop operating system. A guided persistent disk installer, broader Wi-Fi provisioning, and comprehensive hardware compatibility tables are still ahead on the roadmap.
              </p>
              <div className="pt-3 flex flex-wrap gap-6">
                <Link
                  to="/download"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#101116] px-5 py-2.5 text-sm font-semibold text-[#F1E8DC] transition-colors hover:bg-[#232734]"
                >
                  <span>Download latest preview</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/track"
                  className="inline-flex items-center text-sm font-semibold text-[#A85B36] hover:text-[#101116]"
                >
                  View project tracker
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
