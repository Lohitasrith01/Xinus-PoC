import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { motion } from 'framer-motion';
import { SCOPES } from '../auth/msalConfig';
import styles from './LoginPage.module.css';

export function LoginPage() {
  const { instance, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/home', { replace: true });
  }, [isAuthenticated, navigate]);

  const busy =
    inProgress === InteractionStatus.Login ||
    inProgress === InteractionStatus.HandleRedirect;

  return (
    <div className={styles.screen}>
      <div className={styles.gridBg} aria-hidden />
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/assets/Xinus.png"
          alt="Xinus Entreprise"
          className={styles.logo}
        />
        <p className={styles.tagline}>Portail documents</p>
        <div className={styles.rule} />
        <h1 className={styles.h1}>Bienvenue</h1>
        <p className={styles.sub}>
          Connectez-vous avec votre compte Microsoft pour accéder au portail
          Xinus. Les documents des chantiers sont stockés dans OneDrive
          (Microsoft&nbsp;365).
        </p>
        <button
          type="button"
          className={styles.btnMs}
          disabled={busy}
          onClick={() => void instance.loginRedirect({ scopes: SCOPES })}
        >
          <span className={styles.msGrid} aria-hidden>
            <span /><span /><span /><span />
          </span>
          {busy ? 'Redirection…' : 'Se connecter avec Microsoft'}
        </button>
        <p className={styles.foot}>
          Démonstration — navigation chantiers et intégration OneDrive.
        </p>
      </motion.div>
    </div>
  );
}
