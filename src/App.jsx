import { useCallback, useEffect, useState } from 'react';
import PortfolioCockpit from './components/PortfolioCockpit';
import AdminPanel from './components/AdminPanel';
import {
  loadCustomResumeMeta,
  loadPortfolioData,
  resetPortfolioData,
  savePortfolioData,
} from './utils/storage';

function isAdminPath() {
  return window.location.pathname.replace(/\/+$/, '') === '/admin';
}

export default function App() {
  const [routeAdmin, setRouteAdmin] = useState(isAdminPath);
  const [data, setData] = useState(() => loadPortfolioData());
  const [resumeAsset, setResumeAsset] = useState(null);

  const refreshResume = useCallback(async () => {
    const asset = await loadCustomResumeMeta();
    setResumeAsset((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return asset;
    });
  }, []);

  useEffect(() => {
    refreshResume();
    const onPopState = () => setRouteAdmin(isAdminPath());
    const onDataUpdated = (e) => {
      if (e.detail) setData(e.detail);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('portfolio-data-updated', onDataUpdated);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('portfolio-data-updated', onDataUpdated);
    };
  }, [refreshResume]);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setRouteAdmin(path.replace(/\/+$/, '') === '/admin');
  };

  const handleSaveData = (nextData) => {
    const saved = savePortfolioData(nextData);
    setData(saved);
  };

  const handleResetData = () => {
    const fresh = resetPortfolioData();
    setData(fresh);
  };

  if (routeAdmin) {
    return (
      <AdminPanel
        data={data}
        resumeAsset={resumeAsset}
        onSaveData={handleSaveData}
        onResetData={handleResetData}
        onRefreshResume={refreshResume}
        onBackToSite={() => navigate('/')}
      />
    );
  }

  return (
    <PortfolioCockpit
      data={data}
      resumeAsset={resumeAsset}
      onNavigateAdmin={() => navigate('/admin')}
    />
  );
}
