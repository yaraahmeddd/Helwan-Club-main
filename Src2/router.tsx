import React, { useEffect, useState } from 'react';
import Landingpage from './Page/Landingpage';
import Login from './Page/Login';
import Register from './Page/Register';
import IdentityVerification from './Page/IdentityVerification';
import DocumentUpload from './Page/DocumentUpload';
import Dashboard from './Page/Dashboard';
import BranchDetails from './Page/BranchDetails';
import MemberPortal from './Page/MemberPortal';
import AdminDashboard from './Page/Admin';
import GuestPage from './Page/GuestPage';
import SportDetailedPG from './Page/SportDetailedPG';

const normalizeHash = () => {
  const raw = window.location.hash || '#/';
  const withoutHash = raw.startsWith('#') ? raw.slice(1) : raw;
  const noQuery = withoutHash.split('?')[0].split('#')[0];
  const trimmed = noQuery.replace(/\/+$/, '');
  const lower = trimmed.toLowerCase();
  return lower.startsWith('/') ? lower : `/${lower}`;
};

const Router: React.FC = () => {
  const [route, setRoute] = useState(normalizeHash());
  useEffect(() => {
    const onHashChange = () => setRoute(normalizeHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  if (route.startsWith('/branches/')) {
    return <BranchDetails />;
  }
  switch (route) {
    case '/login':
      return <Login />;
    case '/register':
      return <Register />;
    case '/verify':
    case '/identity-verification':
      return <IdentityVerification />;
    case '/upload-documents':
    case '/upload':
      return <DocumentUpload />;
    case '/dashboard':
      return <Dashboard />;
    case '/memberportal':
      return <MemberPortal />;
    case '/admin':
      return <AdminDashboard />;
    case '/guest':
      return <GuestPage />;
    case '/sportdetailed':
      return <SportDetailedPG />;
    case '/':
    default:
      return <Landingpage />;
  }
};

export default Router;


