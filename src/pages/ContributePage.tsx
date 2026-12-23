import { ArrowUpRight } from 'lucide-react';
import { CONTRIBUTION_TRACKS, REPO_LINKS } from '../data/site';
import { CodeBlock } from '../components/CodeBlock';

const WORKFLOW_STEPS = [
  'Locate the relevant repository: copperlinux for system builds, copper-ingot-repo for packages, or copperlinux-site for web documentation.',
  'Review open issues and recent pull requests before beginning larger changes so work does not duplicate active efforts.',
  'Fork the repository under your GitHub account and create a focused branch named after the fix, package, or guide update.',
  'Write clear, maintainable changes following existing script and documentation conventions, keeping claims accurate to verified behavior.',
  'Test your changes locally inside a clean build or virtual machine environment, noting any limitations encountered.',
  'Submit a pull request describing what changed, why it matters, and the exact steps used to test it.',
];

export function ContributePage() {
  return (
    <div className="motion-settle">
      {/* Header */}
      <section className="border-b border-[#262A35] bg-[#090B10] drafting-grid-dark">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-22">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#54B6A6]">Open-source participation</p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-[#F1E8DC]">
              Every contribution moves Copper forward
            </h1>
            <p className="mt-5 text-[16px] leading-[1.72] text-[#C2BCB2]">
              An independent Linux distribution grows through practical, reproducible contributions rather than large marketing budgets. Testing a virtual machine image, reporting a Wi-Fi chipset observation, clarifying documentation, or reviewing an Ingot package manifest all strengthen the project directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={REPO_LINKS.osIssues}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#D77942] px-5 py-2.5 text-sm font-semibold text-[#101116] transition-colors hover:bg-[#E58F5C]"
              >
                <span>Browse open issues</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={REPO_LINKS.osPulls}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#3B404F] px-5 py-2.5 text-sm font-medium text-[#F1E8DC] transition-colors hover:border-[#54B6A6] hover:text-[#8FE0D2]"
              >
                <span>View pull requests</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contribution Tracks — Warm Ivory */}
      <section className="border-b border-[#D2C5B2] bg-[#F1E8DC] text-[#101116]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#101116]">
              Ways to participate
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F4552]">
              Contributions are welcome across systems programming, shell automation, packaging, testing, security review, documentation, and visual design.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-[#C9BBA7] pt-10 md:grid-cols-2 lg:grid-cols-3">
            {CONTRIBUTION_TRACKS.map((track) => (
              <article
                key={track.id}
                className="flex flex-col border-b border-[#D2C5B2] pb-6"
              >
                <div className="text-xs font-medium text-[#A85B36]">{track.focus}</div>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#101116]">
                  {track.role}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#353B46]">
                  {track.description}
                </p>
                <a
                  href={track.startAt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E6F64] hover:text-[#101116]"
                >
                  <span>Open repository link</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow & Packaging Guide — Graphite */}
      <section className="border-b border-[#262A35] bg-[#101116] text-[#F1E8DC]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
                Standard contribution workflow
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#B8B2A9]">
                All code, package updates, and documentation edits follow a straightforward GitHub pull-request workflow so changes remain reviewable and attributed.
              </p>

              <ol className="mt-8 divide-y divide-[#20242F] border-y border-[#262A35]">
                {WORKFLOW_STEPS.map((step, index) => (
                  <li key={step} className="flex gap-4 py-4 text-sm leading-relaxed text-[#D8D1C7]">
                    <span className="font-mono text-xs font-medium text-[#D77942] shrink-0 pt-0.5 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-6 lg:col-span-6 lg:pl-6">
              <h2 className="font-display text-2xl font-semibold text-[#F1E8DC]">
                Submitting packages to Ingot
              </h2>
              <p className="text-[15px] leading-relaxed text-[#B8B2A9]">
                Package definitions live separately in copper-ingot-repo. Before opening a pull request for a new or updated package, confirm the upstream source archive URL, record its verified SHA-256 digest, list runtime dependencies explicitly, and verify clean installation and removal inside Copper Linux.
              </p>
              <CodeBlock
                label="Fork and branch setup"
                code={`git clone https://github.com/YOUR-USERNAME/copper-ingot-repo.git\ncd copper-ingot-repo\ngit checkout -b pkg/example-update`}
              />

              <div className="border-t border-[#262A35] pt-6">
                <h3 className="font-display text-lg font-semibold text-[#F1E8DC]">
                  Contributor recognition
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9DA4B0]">
                  Every merged contributor is credited directly through GitHub commit history and the live contributor list on the Team page. The project does not publish fabricated contributor counts or placeholder rosters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
