import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { RequireAuth } from './routes/RequireAuth';
import { RootRedirect } from './routes/RootRedirect';
import { AppShell } from './layout/AppShell';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectSiteDetailPage } from './pages/ProjectSiteDetailPage';
import { MaintenancePage } from './pages/MaintenancePage';
import { MaintenanceCategoryPage } from './pages/MaintenanceCategoryPage';
import { MaintenanceSiteDetailPage } from './pages/MaintenanceSiteDetailPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';

function DocumentsPageRoute() {
  const { siteId } = useParams<{ siteId: string }>();
  return <DocumentsPage key={siteId} />;
}

export default function App() {
  return (
    <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<RootRedirect />} />
        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:siteId" element={<ProjectSiteDetailPage />} />
            <Route path="/maintenance" element={<MaintenancePage />} />
            <Route
              path="/maintenance/:categoryId"
              element={<MaintenanceCategoryPage />}
            />
            <Route
              path="/maintenance/:categoryId/:siteId"
              element={<MaintenanceSiteDetailPage />}
            />
            <Route
              path="/sites/:siteId/documents"
              element={<DocumentsPageRoute />}
            />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
