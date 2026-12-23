import { Layout } from './components/Layout';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { CopperPage } from './pages/CopperPage';
import { IngotPage } from './pages/IngotPage';
import { DownloadPage } from './pages/DownloadPage';
import { DocsPage } from './pages/DocsPage';
import { ContributePage } from './pages/ContributePage';
import { TeamPage } from './pages/TeamPage';
import { TrackPage } from './pages/TrackPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ActiveRoute() {
  const { path } = useRouter();

  switch (path) {
    case '/':
      return <HomePage />;
    case '/copper':
      return <CopperPage />;
    case '/ingot':
      return <IngotPage />;
    case '/download':
      return <DownloadPage />;
    case '/docs':
      return <DocsPage />;
    case '/contribute':
      return <ContributePage />;
    case '/team':
      return <TeamPage />;
    case '/track':
      return <TrackPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <ActiveRoute />
      </Layout>
    </RouterProvider>
  );
}
