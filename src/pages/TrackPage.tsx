import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { REPO_LINKS, ROADMAP_ITEMS, type RoadmapItem } from '../data/site';
import {
  fetchIssuesAndPulls,
  fetchReleases,
  fetchRepoSummary,
  formatDate,
  type GitHubIssue,
  type GitHubRelease,
  type GitHubRepoSummary,
} from '../lib/github';

const STATUS_STYLE: Record<RoadmapItem['status'], string> = {
  Completed: 'text-[#1E6F64]',
  'In progress': 'text-[#8C5A05]',
  Planned: 'text-[#5B468E]',
};

export function TrackPage() {
  const [filter, setFilter] = useState<'All' | RoadmapItem['status']>('All');
  const [releases, setReleases] = useState<GitHubRelease[]>([]);
  const [issues, setIssues] = useState<GitHubIssue[]>([]);
  const [pulls, setPulls] = useState<GitHubIssue[]>([]);
  const [repoMeta, setRepoMeta] = useState<GitHubRepoSummary | null>(null);
  const [apiState, setApiState] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      fetchRepoSummary('copperlinux'),
      fetchReleases(),
      fetchIssuesAndPulls(),
    ]).then(([repoRes, relRes, ipRes]) => {
      if (!active) return;
      let anyLoaded = false;
      if (repoRes.status === 'fulfilled') {
        setRepoMeta(repoRes.value);
        anyLoaded = true;
      }
      if (relRes.status === 'fulfilled') {
        setReleases(relRes.value.slice(0, 5));
        anyLoaded = true;
      }
      if (ipRes.status === 'fulfilled') {
        setIssues(ipRes.value.issues.slice(0, 8));
        setPulls(ipRes.value.pulls.slice(0, 6));
        anyLoaded = true;
      }
      setApiState(anyLoaded ? 'loaded' : 'fallback');
    });
    return () => {
      active = false;
    };
  }, []);

  const visibleRoadmap =
    filter === 'All'
      ? ROADMAP_ITEMS
      : ROADMAP_ITEMS.filter((item) => item.status === filter);

  return (
    <div className="motion-settle">
      {/* Header */}
      <section className="border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-22">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#F1BA55]">Development tracker</p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-[#F1E8DC]">
              Project status, releases, and active milestones
            </h1>
            <p className="mt-5 text-[16px] leading-[1.72] text-[#C2BCB2]">
              This page brings together live repository activity from GitHub alongside a transparent milestone ledger. Completed capabilities, active work, and planned goals are separated explicitly so visitors never mistake roadmap intentions for shipping software.
            </p>
          </div>

          {apiState === 'loaded' && repoMeta && (
            <dl className="mt-10 grid gap-6 border-t border-[#262A35] pt-7 sm:grid-cols-4">
              <div>
                <dt className="text-xs text-[#89919D]">Repository</dt>
                <dd className="mt-1 font-mono text-sm text-[#F1E8DC]">{repoMeta.full_name}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#89919D]">Last push</dt>
                <dd className="mt-1 text-sm text-[#F1E8DC]">{formatDate(repoMeta.pushed_at)}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#89919D]">Open issues & PRs</dt>
                <dd className="mt-1 font-mono text-sm text-[#F1E8DC] tabular-nums">
                  {repoMeta.open_issues_count}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#89919D]">Default branch</dt>
                <dd className="mt-1 font-mono text-sm text-[#F1E8DC]">{repoMeta.default_branch}</dd>
              </div>
            </dl>
          )}
        </div>
      </section>

      {/* Milestone Ledger — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
                Development milestones
              </h2>
              <p className="mt-2 text-sm text-[#484F5B]">
                Filter by maturity to inspect what currently ships versus what remains active or planned.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5" role="group" aria-label="Filter milestones by status">
              {(['All', 'Completed', 'In progress', 'Planned'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`whitespace-nowrap rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                    filter === status
                      ? 'bg-[#101116] text-[#F1E8DC]'
                      : 'text-[#3F4552] hover:bg-[#E2D5C2]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#C9BBA7] border-y border-[#C9BBA7]">
            {visibleRoadmap.map((item) => (
              <article key={item.id} className="grid gap-3 py-6 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-2">
                  <span className={`text-xs font-semibold ${STATUS_STYLE[item.status]}`}>
                    {item.status}
                  </span>
                  <div className="mt-1 text-xs text-[#5C6370]">{item.area}</div>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#101116] md:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#353B46] md:col-span-6">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Live GitHub Releases, Issues & Pull Requests — Graphite */}
      <section className="bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Releases */}
            <div>
              <div className="flex items-center justify-between border-b border-[#262A35] pb-3">
                <h2 className="font-display text-lg font-semibold text-[#F1E8DC]">
                  Recent releases
                </h2>
                <a
                  href={REPO_LINKS.osReleases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#D77942] hover:underline"
                >
                  All releases
                </a>
              </div>
              {apiState === 'loading' ? (
                <p className="py-5 text-sm text-[#89919D]">Loading releases…</p>
              ) : releases.length > 0 ? (
                <ul className="divide-y divide-[#20242F]">
                  {releases.map((rel) => (
                    <li key={rel.id} className="py-3.5">
                      <a
                        href={rel.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2"
                      >
                        <span className="font-mono text-sm text-[#F1E8DC] group-hover:text-[#D77942]">
                          {rel.tag_name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#6E7582]" aria-hidden="true" />
                      </a>
                      <div className="mt-1 text-xs text-[#89919D]">
                        {rel.prerelease ? 'Pre-release' : 'Release'} · {formatDate(rel.published_at)}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-5 text-sm text-[#9DA4B0]">
                  Release list unavailable via API right now. Browse{' '}
                  <a
                    href={REPO_LINKS.osReleases}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D77942] underline"
                  >
                    GitHub Releases
                  </a>{' '}
                  directly.
                </p>
              )}
            </div>

            {/* Open Issues */}
            <div>
              <div className="flex items-center justify-between border-b border-[#262A35] pb-3">
                <h2 className="font-display text-lg font-semibold text-[#F1E8DC]">
                  Open issues
                </h2>
                <a
                  href={REPO_LINKS.osIssues}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#54B6A6] hover:underline"
                >
                  All issues
                </a>
              </div>
              {apiState === 'loading' ? (
                <p className="py-5 text-sm text-[#89919D]">Loading open issues…</p>
              ) : issues.length > 0 ? (
                <ul className="divide-y divide-[#20242F]">
                  {issues.map((issue) => (
                    <li key={issue.id} className="py-3.5">
                      <a
                        href={issue.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm leading-snug text-[#E4DDD3] hover:text-[#8FE0D2]"
                      >
                        {issue.title}
                      </a>
                      <div className="mt-1 font-mono text-xs text-[#89919D] tabular-nums">
                        #{issue.number} · Updated {formatDate(issue.updated_at)}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-5 text-sm text-[#9DA4B0]">
                  No open issues returned or API unavailable. Inspect the{' '}
                  <a
                    href={REPO_LINKS.osIssues}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#54B6A6] underline"
                  >
                    GitHub issue tracker
                  </a>
                  .
                </p>
              )}
            </div>

            {/* Pull Requests */}
            <div>
              <div className="flex items-center justify-between border-b border-[#262A35] pb-3">
                <h2 className="font-display text-lg font-semibold text-[#F1E8DC]">
                  Open pull requests
                </h2>
                <a
                  href={REPO_LINKS.osPulls}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#A995D6] hover:underline"
                >
                  All pull requests
                </a>
              </div>
              {apiState === 'loading' ? (
                <p className="py-5 text-sm text-[#89919D]">Loading pull requests…</p>
              ) : pulls.length > 0 ? (
                <ul className="divide-y divide-[#20242F]">
                  {pulls.map((pr) => (
                    <li key={pr.id} className="py-3.5">
                      <a
                        href={pr.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm leading-snug text-[#E4DDD3] hover:text-[#C8B9EA]"
                      >
                        {pr.title}
                      </a>
                      <div className="mt-1 font-mono text-xs text-[#89919D] tabular-nums">
                        #{pr.number} · Updated {formatDate(pr.updated_at)}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-5 text-sm text-[#9DA4B0]">
                  No open pull requests right now, or GitHub API is rate-limited. Check{' '}
                  <a
                    href={REPO_LINKS.osPulls}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A995D6] underline"
                  >
                    GitHub pull requests
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
