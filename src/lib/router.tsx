import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_METADATA: Record<string, RouteMeta> = {
  '/': {
    title: 'Copper Linux — Independent Linux Distribution',
    description:
      'Explore Copper Linux, an independent open-source Linux distribution built from source with the Ingot package manager, XFCE and Niri desktop sessions, and open documentation.',
  },
  '/copper': {
    title: 'About Copper Linux — Architecture & Design',
    description:
      'Learn how Copper Linux is built independently from source, how systemd, Ingot, and its desktop sessions fit together, and what limitations remain in current previews.',
  },
  '/ingot': {
    title: 'Ingot Package Manager — Copper Linux',
    description:
      'Discover Ingot, Copper Linux’s custom package manager with SHA-256 checksum verification, dependency resolution, and a growing source-verified package index.',
  },
  '/download': {
    title: 'Download Copper Linux — Experimental Pre-Releases',
    description:
      'Download the latest Copper Linux pre-release ISO directly from GitHub Releases with SHA-256 verification guidance, installation steps, and known limitations.',
  },
  '/docs': {
    title: 'Documentation — Copper Linux',
    description:
      'Read structured technical documentation for Copper Linux covering virtual machine setup, system architecture, Ingot commands, XFCE and Niri desktops, and source builds.',
  },
  '/contribute': {
    title: 'Contribute — Copper Linux',
    description:
      'Join the development of Copper Linux across C systems programming, shell tooling, Ingot packaging, testing, security review, documentation, and design.',
  },
  '/team': {
    title: 'Team & Transparency — Copper Linux',
    description:
      'Meet the people maintaining Copper Linux, see live GitHub contributors, and learn how open development and project decisions are organized.',
  },
  '/track': {
    title: 'Project Status & Tracker — Copper Linux',
    description:
      'Track Copper Linux progress with live GitHub releases, open issues, pull requests, and clear distinctions between completed, active, and planned work.',
  },
};

interface RouterContextValue {
  path: string;
  query: URLSearchParams;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  query: new URLSearchParams(),
  navigate: () => {},
});

function parseHashLocation(): { path: string; query: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') {
    return { path: '/', query: new URLSearchParams() };
  }
  const [pathnamePart, searchPart = ''] = raw.split('?');
  const normalized = pathnamePart.startsWith('/') ? pathnamePart : `/${pathnamePart}`;
  const cleanPath = normalized.length > 1 ? normalized.replace(/\/+$/, '') : '/';
  return { path: cleanPath, query: new URLSearchParams(searchPart) };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState<{ path: string; query: URLSearchParams }>(() =>
    typeof window !== 'undefined' ? parseHashLocation() : { path: '/', query: new URLSearchParams() }
  );

  useEffect(() => {
    const onHashChange = () => {
      setLocationState(parseHashLocation());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = ROUTE_METADATA[locationState.path] ?? {
      title: 'Page Not Found — Copper Linux',
      description: 'The requested page could not be found on Copper Linux.',
    };
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [locationState.path]);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    const targetHash = `#${normalized}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setLocationState(parseHashLocation());
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <RouterContext.Provider value={{ path: locationState.path, query: locationState.query, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({
  to,
  children,
  className = '',
  onClick,
  ariaCurrent,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: 'page' | undefined;
}) {
  const { navigate } = useRouter();
  const href = `#${to.startsWith('/') ? to : `/${to}`}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
    onClick?.();
  };

  return (
    <a href={href} onClick={handleClick} className={className} aria-current={ariaCurrent}>
      {children}
    </a>
  );
}
