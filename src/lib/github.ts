export interface GitHubReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
  content_type: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  prerelease: boolean;
  draft: boolean;
  published_at: string;
  html_url: string;
  body: string;
  assets: GitHubReleaseAsset[];
}

export interface GitHubContributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
  type: string;
}

export interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  state: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  labels: Array<{ name: string; color: string }>;
  pull_request?: { url: string };
}

export interface GitHubRepoSummary {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  pushed_at: string;
  default_branch: string;
}

export interface GitHubIngotFile {
  name: string;
  path: string;
  type: 'file' | 'dir';
  html_url: string;
}

const API_BASE = 'https://api.github.com';
const cache = new Map<string, { data: unknown; ts: number }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

async function fetchJson<T>(endpoint: string): Promise<T> {
  const cached = cache.get(endpoint);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data as T;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API responded with status ${response.status}`);
  }

  const data = (await response.json()) as T;
  cache.set(endpoint, { data, ts: Date.now() });
  return data;
}

export async function fetchReleases(): Promise<GitHubRelease[]> {
  const raw = await fetchJson<unknown>('/repos/12hrformat/copperlinux/releases?per_page=15');
  if (!Array.isArray(raw)) {
    throw new Error('Unexpected releases response format');
  }
  return raw.filter(
    (item): item is GitHubRelease =>
      Boolean(item) &&
      typeof item === 'object' &&
      'tag_name' in item &&
      typeof (item as GitHubRelease).tag_name === 'string' &&
      !(item as GitHubRelease).draft
  );
}

export async function fetchContributors(): Promise<GitHubContributor[]> {
  const raw = await fetchJson<unknown>('/repos/12hrformat/copperlinux/contributors?per_page=30');
  if (!Array.isArray(raw)) {
    throw new Error('Unexpected contributors response format');
  }
  return raw.filter(
    (item): item is GitHubContributor =>
      Boolean(item) &&
      typeof item === 'object' &&
      'login' in item &&
      typeof (item as GitHubContributor).login === 'string'
  );
}

export async function fetchIssuesAndPulls(): Promise<{
  issues: GitHubIssue[];
  pulls: GitHubIssue[];
}> {
  const raw = await fetchJson<unknown>('/repos/12hrformat/copperlinux/issues?state=open&per_page=20');
  if (!Array.isArray(raw)) {
    throw new Error('Unexpected issues response format');
  }
  const valid = raw.filter(
    (item): item is GitHubIssue =>
      Boolean(item) &&
      typeof item === 'object' &&
      'number' in item &&
      typeof (item as GitHubIssue).title === 'string'
  );
  return {
    issues: valid.filter((item) => !item.pull_request),
    pulls: valid.filter((item) => Boolean(item.pull_request)),
  };
}

export async function fetchRepoSummary(repo: 'copperlinux' | 'copper-ingot-repo' | 'copperlinux-site'): Promise<GitHubRepoSummary> {
  const raw = await fetchJson<GitHubRepoSummary>(`/repos/12hrformat/${repo}`);
  if (!raw || typeof raw.full_name !== 'string') {
    throw new Error('Unexpected repository metadata format');
  }
  return raw;
}

export async function fetchIngotRepoContents(): Promise<GitHubIngotFile[]> {
  const raw = await fetchJson<unknown>('/repos/12hrformat/copper-ingot-repo/contents');
  if (!Array.isArray(raw)) {
    throw new Error('Unexpected repository contents response format');
  }
  return raw.filter(
    (item): item is GitHubIngotFile =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as GitHubIngotFile).name === 'string' &&
      ((item as GitHubIngotFile).type === 'file' || (item as GitHubIngotFile).type === 'dir')
  );
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(value >= 100 ? 0 : 1)} ${units[index]}`;
}

export function formatDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Date unavailable';
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function extractSha256FromReleaseBody(body: string): string | null {
  if (!body) return null;
  const match = body.match(/\b[a-fA-F0-9]{64}\b/);
  return match ? match[0].toLowerCase() : null;
}
