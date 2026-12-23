import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { REPO_LINKS } from '../data/site';
import { COPPER_ASSETS } from '../data/assets';

const NAV_ITEMS = [
  { to: '/copper', label: 'Overview' },
  { to: '/ingot', label: 'Ingot' },
  { to: '/docs', label: 'Docs' },
  { to: '/contribute', label: 'Contribute' },
  { to: '/team', label: 'Team' },
  { to: '/track', label: 'Track' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#101116] text-[#F1E8DC]">
      {/* Strict 3-zone single-row header */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#262A35] bg-[#101116]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line brand mark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-[17px] font-semibold tracking-tight text-[#F1E8DC] transition-colors hover:text-[#E58F5C]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <polygon points="4,7 12,3 20,7 12,11" fill="#D77942" />
              <polygon points="4,7 12,11 12,21 4,17" fill="#A85B36" />
              <polygon points="20,7 12,11 12,21 20,17" fill="#54B6A6" />
            </svg>
            <span>Copper Linux</span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = path === item.to || (item.to === '/docs' && path.startsWith('/docs'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  ariaCurrent={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                    active
                      ? 'text-[#F1E8DC] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D77942]'
                      : 'text-[#B4BAC4] hover:text-[#F1E8DC]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/download"
              className="hidden whitespace-nowrap shrink-0 rounded-sm bg-[#D77942] px-4 py-2 text-sm font-semibold text-[#101116] transition-colors hover:bg-[#E58F5C] sm:inline-flex"
            >
              Download
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#262A35] text-[#F1E8DC] transition-colors hover:bg-[#171921] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Accessible mobile drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-b border-[#262A35] bg-[#101116] px-5 py-5 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className={`rounded-sm px-3 py-2.5 text-sm font-medium ${
                  path === '/' ? 'bg-[#171921] text-[#D77942]' : 'text-[#E4DDD3]'
                }`}
              >
                Home
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-sm px-3 py-2.5 text-sm font-medium ${
                    path === item.to ? 'bg-[#171921] text-[#D77942]' : 'text-[#E4DDD3]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={REPO_LINKS.os}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium text-[#B4BAC4] hover:text-[#F1E8DC]"
              >
                <span>GitHub repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/download"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex justify-center rounded-sm bg-[#D77942] px-4 py-2.5 text-sm font-semibold text-[#101116]"
              >
                Download Copper Linux
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#262A35] bg-[#090B10] text-[#B4BAC4]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 font-display text-xl font-semibold text-[#F1E8DC]"
              >
                <img
                  src={COPPER_ASSETS.logoMark.src}
                  alt=""
                  width={26}
                  height={26}
                  className="h-6 w-6 shrink-0 object-contain mix-blend-screen"
                />
                <span>Copper Linux</span>
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9DA4B0]">
                An independent, open-source Linux distribution built from source. Maintained publicly on GitHub with the Ingot package manager and clear documentation separating current capabilities from planned work.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h2 className="font-sans text-xs font-semibold tracking-wider text-[#F1E8DC]">
                  Distribution
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <Link to="/" className="transition-colors hover:text-[#F1E8DC]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/copper" className="transition-colors hover:text-[#F1E8DC]">
                      Copper Linux
                    </Link>
                  </li>
                  <li>
                    <Link to="/ingot" className="transition-colors hover:text-[#F1E8DC]">
                      Ingot Package Manager
                    </Link>
                  </li>
                  <li>
                    <Link to="/download" className="transition-colors hover:text-[#F1E8DC]">
                      Download
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-xs font-semibold tracking-wider text-[#F1E8DC]">
                  Project
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <Link to="/docs" className="transition-colors hover:text-[#F1E8DC]">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link to="/contribute" className="transition-colors hover:text-[#F1E8DC]">
                      Contribute
                    </Link>
                  </li>
                  <li>
                    <Link to="/team" className="transition-colors hover:text-[#F1E8DC]">
                      Team & Transparency
                    </Link>
                  </li>
                  <li>
                    <Link to="/track" className="transition-colors hover:text-[#F1E8DC]">
                      Project Tracker
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-xs font-semibold tracking-wider text-[#F1E8DC]">
                  Repositories
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={REPO_LINKS.os}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F1E8DC]"
                    >
                      <span>copperlinux</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={REPO_LINKS.ingotRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F1E8DC]"
                    >
                      <span>copper-ingot-repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={REPO_LINKS.siteRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F1E8DC]"
                    >
                      <span>copperlinux-site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={REPO_LINKS.osIssues}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F1E8DC]"
                    >
                      <span>Issue tracker</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={REPO_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F1E8DC]"
                    >
                      <span>Discord community</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={REPO_LINKS.email}
                      className="transition-colors hover:text-[#F1E8DC]"
                    >
                      12hrformat@proton.me
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 copper-hairline" />
          <div className="mt-6 flex flex-col gap-3 text-xs text-[#89919D] sm:flex-row sm:items-center sm:justify-between">
            <p>Copper Linux is released under the MIT license by 12hrformat and contributors.</p>
            <p>Linux is a registered trademark of Linus Torvalds. Third-party notices live in THIRD_PARTY_NOTICES.md.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
