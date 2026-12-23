import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, Search, X } from 'lucide-react';
import { DOC_ARTICLES, DOC_CATEGORIES } from '../data/docs';
import { useRouter } from '../lib/router';
import { CodeBlock } from '../components/CodeBlock';

export function DocsPage() {
  const { query, navigate } = useRouter();
  const requestedSlug = query.get('article') || DOC_ARTICLES[0].slug;
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const currentIndex = Math.max(
    0,
    DOC_ARTICLES.findIndex((a) => a.slug === requestedSlug)
  );
  const article = DOC_ARTICLES[currentIndex] ?? DOC_ARTICLES[0];
  const prevArticle = currentIndex > 0 ? DOC_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < DOC_ARTICLES.length - 1 ? DOC_ARTICLES[currentIndex + 1] : null;

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return DOC_ARTICLES;
    return DOC_ARTICLES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const headings = useMemo(
    () => article.blocks.filter((b) => b.type === 'h2' && b.id && b.text),
    [article]
  );

  useEffect(() => {
    document.title = `${article.title} — Copper Linux Docs`;
  }, [article.title]);

  const selectArticle = (slug: string) => {
    navigate(`/docs?article=${encodeURIComponent(slug)}`);
    setMobileNavOpen(false);
  };

  const renderSidebar = () => (
    <div className="space-y-6">
      <label className="relative block">
        <Search
          className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5C6370]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search documentation..."
          aria-label="Search documentation articles"
          className="w-full rounded-sm border border-[#C9BBA7] bg-[#FAF6F0] py-2 pl-9 pr-3 text-sm text-[#101116] placeholder:text-[#6C727E] focus:border-[#A85B36] focus:outline-none"
        />
      </label>

      {DOC_CATEGORIES.map((category) => {
        const items = filteredArticles.filter((a) => a.category === category);
        if (items.length === 0) return null;
        return (
          <div key={category}>
            <div className="text-xs font-semibold tracking-wider text-[#5C6370]">
              {category}
            </div>
            <ul className="mt-2 space-y-0.5">
              {items.map((item) => {
                const active = item.slug === article.slug;
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => selectArticle(item.slug)}
                      className={`w-full rounded-sm px-2.5 py-1.5 text-left text-sm transition-colors ${
                        active
                          ? 'bg-[#101116] font-medium text-[#F1E8DC]'
                          : 'text-[#353B46] hover:bg-[#E2D5C2] hover:text-[#101116]'
                      }`}
                    >
                      {item.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      {filteredArticles.length === 0 && (
        <p className="text-sm text-[#545A66]">
          No articles matched &ldquo;{searchTerm}&rdquo;.
        </p>
      )}
    </div>
  );

  return (
    <div className="motion-settle bg-[#F1E8DC] text-[#101116]">
      {/* Documentation Subheader */}
      <div className="border-b border-[#D2C5B2] bg-[#E6DAC8]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="text-sm font-medium text-[#353B46]">
            Documentation <span className="mx-1.5 text-[#8A7F70]">/</span>{' '}
            <span className="text-[#101116]">{article.category}</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-sm border border-[#BFAEA0] bg-[#F1E8DC] px-3 py-1.5 text-xs font-medium text-[#101116] lg:hidden"
          >
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Browse docs</span>
          </button>
        </div>
        {mobileNavOpen && (
          <div className="border-t border-[#D2C5B2] bg-[#F1E8DC] px-5 py-5 lg:hidden">
            {renderSidebar()}
          </div>
        )}
      </div>

      {/* Main 3-column Reading Layout */}
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Navigation Rail */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
              {renderSidebar()}
            </div>
          </aside>

          {/* Reading Column */}
          <article className="editorial-prose min-w-0 lg:col-span-7">
            <div className="text-xs font-medium text-[#545A66]">
              {article.category} · {article.status}
            </div>
            <h1 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight text-[#101116]">
              {article.title}
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-[#484F5B]">
              {article.summary}
            </p>

            <div className="mt-8 space-y-6 border-t border-[#D2C5B2] pt-8">
              {article.blocks.map((block, index) => {
                if (block.type === 'h2') {
                  return (
                    <h2
                      key={block.id || index}
                      id={block.id}
                      className="scroll-mt-24 pt-4 font-display text-xl font-semibold text-[#101116]"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'p') {
                  return (
                    <p key={index} className="text-[15.5px] leading-[1.78] text-[#282D37]">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === 'list' && block.items) {
                  return (
                    <ul key={index} className="space-y-2.5 text-[15px] leading-relaxed text-[#282D37]">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#A85B36]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'code' && block.code) {
                  return (
                    <CodeBlock
                      key={index}
                      code={block.code}
                      label={block.label}
                      surface="light"
                    />
                  );
                }
                if (block.type === 'note') {
                  return (
                    <div
                      key={index}
                      className="rounded-sm border border-[#C9BBA7] bg-[#E6DAC8] p-4 text-sm leading-relaxed text-[#282D37]"
                    >
                      <strong className="font-semibold text-[#101116]">Note: </strong>
                      {block.text}
                    </div>
                  );
                }
                return null;
              })}
            </div>

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Article pagination"
              className="mt-14 grid gap-4 border-t border-[#D2C5B2] pt-8 sm:grid-cols-2"
            >
              <div>
                {prevArticle && (
                  <button
                    type="button"
                    onClick={() => selectArticle(prevArticle.slug)}
                    className="group flex flex-col items-start text-left"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-[#5C6370]">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </span>
                    <span className="mt-1 font-display text-base font-semibold text-[#101116] group-hover:text-[#A85B36]">
                      {prevArticle.title}
                    </span>
                  </button>
                )}
              </div>
              <div className="sm:text-right">
                {nextArticle && (
                  <button
                    type="button"
                    onClick={() => selectArticle(nextArticle.slug)}
                    className="group ml-auto flex flex-col items-start sm:items-end"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-[#5C6370]">
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1 font-display text-base font-semibold text-[#101116] group-hover:text-[#A85B36]">
                      {nextArticle.title}
                    </span>
                  </button>
                )}
              </div>
            </nav>
          </article>

          {/* Right Table of Contents */}
          <aside className="hidden lg:col-span-2 lg:block">
            {headings.length > 0 && (
              <div className="sticky top-24">
                <div className="text-xs font-semibold tracking-wider text-[#5C6370]">
                  On this page
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(heading.id!);
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-[#484F5B] transition-colors hover:text-[#A85B36]"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
