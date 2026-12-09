import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { trackJourney } from '../lib/journeyAnalytics';

const agencyAnchors = new Set(['#hero', '#services', '#contact']);

export default function ScrollToTop({ trainingVersion }: { trainingVersion: 'legacy' | 'guided' }) {
  const { pathname, hash, search } = useLocation();
  const navigate = useNavigate();
  const previousPath = useRef<string>();
  const previousVersion = useRef<string>();

  useEffect(() => {
    if (pathname === '/' && agencyAnchors.has(hash)) {
      navigate({ pathname: '/agence', hash, search }, { replace: true });
      return;
    }

    const pathChanged = previousPath.current !== pathname;
    const versionChanged = previousVersion.current !== trainingVersion;
    previousPath.current = pathname;
    previousVersion.current = trainingVersion;

    if (pathname === '/' && (pathChanged || versionChanged)) {
      trackJourney('journey_view', { journey: 'training', version: trainingVersion });
    } else if (pathChanged && pathname.replace(/\/$/, '') === '/agence') {
      trackJourney('journey_view', { journey: 'agency' });
    }

    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else if (pathChanged || !hash) window.scrollTo(0, 0);
  }, [pathname, hash, search, navigate, trainingVersion]);

  return null;
}
