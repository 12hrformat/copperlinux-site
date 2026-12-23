import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { REPO_LINKS } from '../data/site';
import { fetchContributors, type GitHubContributor } from '../lib/github';

export function TeamPage() {
  const [contributors, setContributors] = useState<GitHubContributor[]>([]);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    fetchContributors()
      .then((list) => {
        if (!active) return;
        setContributors(list);
        setStatus('loaded');
      })
      .catch(() => {
        if (active) setStatus('fallback');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="motion-settle">
      {/* Header */}
      <section className="border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-22">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#A995D6]">Project transparency</p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-[#F1E8DC]">
              Who maintains Copper Linux
            </h1>
            <p className="mt-5 text-[16px] leading-[1.72] text-[#C2BCB2]">
              Copper Linux is an independent open-source effort maintained publicly rather than operated behind a large corporate organization. Keeping authorship, discussions, and source repositories visible helps visitors understand exactly how decisions are made.
            </p>
          </div>
        </div>
      </section>

      {/* Maintainer & Organization — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="editorial-prose space-y-5 lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
                Lead maintainer and governance
              </h2>
              <p className="text-[16px] text-[#2F3540]">
                The project is initiated and maintained by{' '}
                <a
                  href={REPO_LINKS.maintainer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#A85B36] underline underline-offset-4 hover:text-[#101116]"
                >
                  12hrformat
                </a>{' '}
                on GitHub. Core distribution architecture, release tagging, Ingot repository curation, and documentation reviews take place openly through issues and pull requests across the project’s public repositories.
              </p>
              <p className="text-[16px] text-[#2F3540]">
                Rather than presenting an invented organizational chart or fictional team members, this page displays real contributors fetched directly from GitHub alongside links to the exact channels where technical discussions occur.
              </p>
            </div>

            <div className="border-t border-[#C9BBA7] pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <h3 className="font-display text-xl font-semibold text-[#101116]">
                Where work and discussions happen
              </h3>
              <dl className="mt-5 divide-y divide-[#C9BBA7] text-sm">
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-medium text-[#101116]">Operating system source</dt>
                  <dd>
                    <a
                      href={REPO_LINKS.os}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E6F64] hover:underline"
                    >
                      <span>12hrformat/copperlinux</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-medium text-[#101116]">Ingot package repository</dt>
                  <dd>
                    <a
                      href={REPO_LINKS.ingotRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E6F64] hover:underline"
                    >
                      <span>12hrformat/copper-ingot-repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-medium text-[#101116]">Website & documentation</dt>
                  <dd>
                    <a
                      href={REPO_LINKS.siteRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E6F64] hover:underline"
                    >
                      <span>12hrformat/copperlinux-site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-medium text-[#101116]">Bug reports & feature proposals</dt>
                  <dd>
                    <a
                      href={REPO_LINKS.osIssues}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E6F64] hover:underline"
                    >
                      <span>GitHub Issues</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-medium text-[#101116]">Discord community</dt>
                  <dd>
                    <a
                      href={REPO_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E6F64] hover:underline"
                    >
                      <span>discord.gg/qCQdxNV9Va</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-medium text-[#101116]">Direct contact</dt>
                  <dd>
                    <a
                      href={REPO_LINKS.email}
                      className="text-[#1E6F64] hover:underline"
                    >
                      12hrformat@proton.me
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Live GitHub Contributors — Graphite */}
      <section className="bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
                Repository contributors
              </h2>
              <p className="mt-2 text-sm text-[#9DA4B0]">
                Loaded live from the public GitHub contributor history for 12hrformat/copperlinux.
              </p>
            </div>
            <a
              href={`${REPO_LINKS.os}/graphs/contributors`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#D77942] hover:text-[#E58F5C]"
            >
              <span>Full graph on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {status === 'loading' && (
            <p className="mt-8 text-sm text-[#9DA4B0]">Loading contributor records from GitHub…</p>
          )}

          {status === 'loaded' && contributors.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {contributors.map((person) => (
                <a
                  key={person.id}
                  href={person.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border-t border-[#262A35] pt-5 transition-colors hover:border-[#D77942]"
                >
                  <img
                    src={person.avatar_url}
                    alt={`${person.login} GitHub avatar`}
                    width={48}
                    height={48}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-sm border border-[#262A35] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate font-display text-base font-semibold text-[#F1E8DC]">
                      {person.login}
                    </div>
                    <div className="font-mono text-xs text-[#89919D] tabular-nums">
                      {person.contributions} {person.contributions === 1 ? 'commit' : 'commits'}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}

          {(status === 'fallback' || (status === 'loaded' && contributors.length === 0)) && (
            <div className="mt-8 max-w-2xl border-t border-[#262A35] pt-6 text-sm leading-relaxed text-[#B8B2A9]">
              <p>
                Live contributor data could not be retrieved right now. The repository is maintained by{' '}
                <a
                  href={REPO_LINKS.maintainer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#D77942] underline underline-offset-2"
                >
                  12hrformat
                </a>
                ; inspect the full commit and contributor log directly on GitHub.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
