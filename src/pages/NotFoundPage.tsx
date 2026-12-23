import { ArrowLeft } from 'lucide-react';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <section className="motion-settle bg-[#090B10] drafting-grid-dark">
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col justify-center px-5 py-24 sm:px-8">
        <div className="max-w-xl border-t border-[#D77942] pt-8">
          <p className="font-mono text-xs text-[#D77942]">404 · Route not found</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1E8DC]">
            The page you requested could not be found
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#B4BAC4]">
            This address may have moved during the site reorganization or contain a typographical error. Use the navigation above or return to the Copper Linux homepage to continue browsing.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#D77942] px-5 py-2.5 text-sm font-semibold text-[#101116] transition-colors hover:bg-[#E58F5C]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return home</span>
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center rounded-sm border border-[#3B404F] px-5 py-2.5 text-sm font-medium text-[#F1E8DC] transition-colors hover:border-[#54B6A6]"
            >
              Browse documentation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
