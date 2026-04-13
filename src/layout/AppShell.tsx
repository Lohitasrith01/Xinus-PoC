import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useMsal } from '@azure/msal-react';
import { useDemoUser, DEMO_ROLE_LABELS } from '../context/DemoUserContext';
import type { DemoRole } from '../data/mockSites';
import { getRedirectUri } from '../auth/msalConfig';
import styles from './AppShell.module.css';

export function AppShell() {
  const location = useLocation();
  const { pathname, search } = location;
  const q = new URLSearchParams(search);
  const docsCtx = q.get('ctx');
  const onDocuments =
    /^\/sites\/[^/]+\/documents$/.test(pathname);
  const ribbonHome = pathname === '/home';
  const ribbonProjects =
    pathname.startsWith('/projects') ||
    (onDocuments && docsCtx !== 'maintenance');
  const ribbonMaintenance =
    pathname.startsWith('/maintenance') ||
    (onDocuments && docsCtx === 'maintenance');
  const ribbonNotifications = pathname.startsWith('/notifications');
  const ribbonProfile = pathname.startsWith('/profile');

  const reduceMotion = useReducedMotion();
  const { instance } = useMsal();
  const { displayName, role, setRole, loading } = useDemoUser();

  const initials = (displayName || 'U')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <NavLink to="/home" className={styles.logoLink}>
          <img
            src="/assets/Xinus.png"
            alt="Xinus Entreprise"
            className={styles.logo}
          />
        </NavLink>

        <div className={styles.userStrip}>
          <div className={styles.userChip}>
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.userText}>
              <span className={styles.userName}>
                {loading ? '…' : displayName || 'Utilisateur'}
              </span>
              <span className={styles.roleBadge}>
                {DEMO_ROLE_LABELS[role]}
              </span>
            </div>
          </div>
          {import.meta.env.DEV && (
            <label className={styles.devRole}>
              <span>Démo rôle</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as DemoRole)}
                aria-label="Changer le rôle démo"
              >
                {(Object.keys(DEMO_ROLE_LABELS) as DemoRole[]).map((r) => (
                  <option key={r} value={r}>
                    {DEMO_ROLE_LABELS[r]}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            type="button"
            className={styles.btnOut}
            onClick={() => {
              const acc =
                instance.getActiveAccount() || instance.getAllAccounts()[0];
              instance.setActiveAccount(null);
              if (acc) {
                void instance.logoutRedirect({
                  account: acc,
                  postLogoutRedirectUri: getRedirectUri(),
                });
              } else {
                window.location.href = '/login';
              }
            }}
          >
            Déconnexion
          </button>
        </div>
      </header>

      <nav className={styles.ribbon} aria-label="Navigation principale">
        <NavLink
          to="/home"
          end
          className={() =>
            ribbonHome ? styles.ribbonLinkActive : styles.ribbonLink
          }
        >
          Accueil
        </NavLink>
        <NavLink
          to="/projects"
          className={() =>
            ribbonProjects ? styles.ribbonLinkActive : styles.ribbonLink
          }
        >
          Projets
        </NavLink>
        <NavLink
          to="/maintenance"
          className={() =>
            ribbonMaintenance ? styles.ribbonLinkActive : styles.ribbonLink
          }
        >
          Maintenance
        </NavLink>
        <NavLink
          to="/notifications"
          className={() =>
            ribbonNotifications ? styles.ribbonLinkActive : styles.ribbonLink
          }
        >
          Notifications
        </NavLink>
        <NavLink
          to="/profile"
          className={() =>
            ribbonProfile ? styles.ribbonLinkActive : styles.ribbonLink
          }
        >
          Profil
        </NavLink>
      </nav>

      <motion.main
        key={location.pathname + location.search}
        className={
          styles.main + (pathname === '/home' ? ' ' + styles.mainFlush : '')
        }
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.main>
    </div>
  );
}
