import { Navigate, Outlet } from 'react-router-dom';
import { useIsAuthenticated, useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { DemoUserProvider } from '../context/DemoUserContext';

export function RequireAuth() {
  const { inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  if (
    inProgress === InteractionStatus.Startup ||
    inProgress === InteractionStatus.HandleRedirect ||
    inProgress === InteractionStatus.Login
  ) {
    return <div className="page-loading">Chargement…</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <DemoUserProvider>
      <Outlet />
    </DemoUserProvider>
  );
}
