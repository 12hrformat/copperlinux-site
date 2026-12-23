import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, Copy, Check } from 'lucide-react';
import { Link } from '../lib/router';
import { REPO_LINKS } from '../data/site';
import {
  INGOT_CATEGORIES,
  INGOT_CATEGORY_COUNTS,
  INGOT_REFERENCE_PACKAGES,
  type IngotPackageEntry,
} from '../data/packages';
import { fetchIngotRepoContents, type GitHubIngotFile } from '../lib/github';
import { IngotPipelineVisual } from '../components/IngotPipelineVisual';
import { IngotTerminal } from '../components/IngotTerminal';
import { CodeBlock } from '../components/CodeBlock';

export function IngotPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof INGOT_CATEGORIES)[number]>('All');
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);
  const [repoFiles, setRepoFiles] = useState<GitHubIngotFile[]>([]);
  const [repoState, setRepoState] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    fetchIngotRepoContents()
      .then((files) => {
        if (!active) return;
        setRepoFiles(files.slice(0, 12));
        setRepoState('loaded');
      })
      .catch(() => {
        if (active) setRepoState('fallback');
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INGOT_REFERENCE_PACKAGES.filter((pkg: IngotPackageEntry) => {
      const matchCategory = category === 'All' || pkg.category === category;
      const matchText =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q);
      return matchCategory && matchText;
    });
  }, [query, category]);

  const handleCopyCommand = async (pkgName: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedPkg(pkgName);
      window.setTimeout(() => setCopiedPkg(null), 1600);
    } catch {
      setCopiedPkg(null);
    }
  };

  return (
    <div className="motion-settle">
      {/* Ingot Hero — Deep Graphite with Oxidized Teal character */}
      <section className="border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#54B6A6]">
                Package management · copper-ingot-repo
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-semibold leading-[1.07] tracking-tight text-[#F1E8DC]">
                Ingot manages software from index to installation
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.72] text-[#C2BCB2]">
                Because Copper Linux is not derived from another distribution, it cannot rely on apt, pacman, or dnf to manage installed software. Ingot fills that role directly, synchronizing metadata from copper-ingot-repo, resolving dependencies, and checking SHA-256 checksums before placing packages on disk.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={REPO_LINKS.ingotRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#54B6A6] px-5 py-2.5 text-sm font-semibold text-[#090B10] transition-colors hover:bg-[#73C7B8]"
                >
                  <span>Open copper-ingot-repo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/docs?article=ingot-package-management"
                  className="border-b border-[#4E5566] py-1 text-sm font-medium text-[#F1E8DC] transition-colors hover:border-[#54B6A6] hover:text-[#8FE0D2]"
                >
                  Read Ingot documentation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <IngotPipelineVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Lifecycle — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="editorial-prose space-y-4 lg:col-span-5">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
                How Ingot handles package integrity
              </h2>
              <p className="text-[15px] text-[#353B46]">
                Ingot separates package delivery from the operating-system ISO pipeline. Applications and libraries are indexed inside the public copper-ingot-repo repository, so package metadata and checksum records can be reviewed openly alongside pull requests.
              </p>
              <p className="text-[15px] text-[#353B46]">
                When installing software, Ingot fetches index definitions, resolves declared dependencies, downloads each required archive, and validates its SHA-256 hash against the repository manifest. If verification does not match, unpacking stops immediately.
              </p>
            </div>

            <div className="divide-y divide-[#C9BBA7] border-y border-[#C9BBA7] lg:col-span-7">
              {[
                {
                  num: '01',
                  title: 'Index synchronization',
                  text: 'Running sudo ingot update fetches the latest package catalog and checksum definitions from copper-ingot-repo.',
                },
                {
                  num: '02',
                  title: 'Dependency resolution',
                  text: 'Before unpacking an application, Ingot identifies required runtime libraries declared in the package metadata.',
                },
                {
                  num: '03',
                  title: 'SHA-256 verification',
                  text: 'Downloaded package archives are checked against recorded 64-character SHA-256 digests to guard against corrupted or altered transfers.',
                },
                {
                  num: '04',
                  title: 'Tracked installation and removal',
                  text: 'Ingot records installed package metadata locally so software can be inspected later with ingot info or removed cleanly with sudo ingot remove.',
                },
              ].map((step) => (
                <div key={step.num} className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-4">
                  <span className="font-mono text-xs font-medium text-[#1E6F64] sm:col-span-1 sm:pt-1">
                    {step.num}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#101116] sm:col-span-4">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3F4552] sm:col-span-7">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Terminal Walkthrough & Verified Commands — Graphite */}
      <section className="border-b border-[#262A35] bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
              Everyday Ingot commands
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#B8B2A9]">
              Select a command tab inside the interactive view below to see an illustrative transcript of how Ingot refreshes its index, searches packages, verifies checksums, and manages installations.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <IngotTerminal />
            </div>
            <div className="space-y-4 lg:col-span-5">
              <CodeBlock
                label="Quick reference — all 9 verified commands"
                code={`sudo ingot install tcpdump\nsudo ingot remove tcpdump\nsudo ingot reinstall fastfetch\nsudo ingot update\ningot inspect tcpdump\ningot info fastfetch\ningot search hyprland\ningot index\ningot list`}
              />
              <div className="border-t border-[#262A35] pt-4 text-xs leading-relaxed text-[#9DA4B0]">
                Repository structure snapshot:{' '}
                {repoState === 'loaded' && repoFiles.length > 0 ? (
                  <span>
                    fetched live from{' '}
                    <a
                      href={REPO_LINKS.ingotRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8FE0D2] underline underline-offset-2"
                    >
                      copper-ingot-repo
                    </a>
                    .
                  </span>
                ) : (
                  <span>
                    live GitHub API preview unavailable right now; browse the source tree directly at{' '}
                    <a
                      href={REPO_LINKS.ingotRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8FE0D2] underline underline-offset-2"
                    >
                      github.com/12hrformat/copper-ingot-repo
                    </a>
                    .
                  </span>
                )}
              </div>
              {repoState === 'loaded' && repoFiles.length > 0 && (
                <ul className="divide-y divide-[#20242F] border-y border-[#262A35] text-xs">
                  {repoFiles.map((entry) => (
                    <li key={entry.path} className="flex items-center justify-between py-2">
                      <a
                        href={entry.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#D6CFC5] hover:text-[#8FE0D2]"
                      >
                        {entry.name}
                        {entry.type === 'dir' ? '/' : ''}
                      </a>
                      <span className="text-[#808794]">{entry.type === 'dir' ? 'Directory' : 'File'}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Reference Package Browser — Warm Ivory */}
      <section className="bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
                Package browser ({INGOT_CATEGORY_COUNTS.All} indexed packages)
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#3F4552]">
                Representative sample verified against copper-ingot-repo/iso/copper/pkg/index.json. Category totals reflect the real repository index across libs, tools, desktop, network, fonts, and hacking.
              </p>
            </div>
            <a
              href={REPO_LINKS.ingotRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#1E6F64] hover:text-[#101116]"
            >
              <span>Inspect full index on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Search & Category Controls */}
          <div className="mt-8 flex flex-col gap-4 border-y border-[#C9BBA7] py-5 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex w-full max-w-sm items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#5C6370]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter packages by name or purpose..."
                aria-label="Filter Ingot packages"
                className="w-full rounded-sm border border-[#BFAEA0] bg-[#FAF6F0] py-2 pl-9 pr-3 text-sm text-[#101116] placeholder:text-[#6A707C] focus:border-[#1E6F64] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
              {INGOT_CATEGORIES.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`whitespace-nowrap rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#101116] text-[#F1E8DC]'
                        : 'text-[#3F4552] hover:bg-[#E2D5C2] hover:text-[#101116]'
                    }`}
                  >
                    {cat} ({INGOT_CATEGORY_COUNTS[cat] ?? 0})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Package Ledger */}
          {filteredPackages.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#4A505C]">
              No reference packages matched &ldquo;{query}&rdquo; in {category}. Clear the filter or search directly inside{' '}
              <a
                href={REPO_LINKS.ingotRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1E6F64] underline"
              >
                copper-ingot-repo
              </a>
              .
            </div>
          ) : (
            <div className="divide-y divide-[#C9BBA7]">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.name}
                  className="grid gap-4 py-6 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="md:col-span-3">
                    <div className="font-mono text-base font-medium text-[#101116]">
                      {pkg.name}
                    </div>
                    <div className="mt-1 text-xs text-[#545A66]">{pkg.category}</div>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed text-[#2F3540]">{pkg.summary}</p>
                    <p className="mt-1 text-xs text-[#5C6370]">{pkg.notes}</p>
                  </div>
                  <div className="flex items-center justify-between gap-3 md:col-span-4 md:justify-end">
                    <code className="rounded-sm bg-[#E2D5C2] px-2.5 py-1.5 font-mono text-xs text-[#101116]">
                      {pkg.installCmd}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(pkg.name, pkg.installCmd)}
                      aria-label={`Copy install command for ${pkg.name}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#BFAEA0] text-[#2F3540] transition-colors hover:bg-[#101116] hover:text-[#F1E8DC]"
                    >
                      {copiedPkg === pkg.name ? (
                        <Check className="h-3.5 w-3.5 text-[#1E6F64]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
