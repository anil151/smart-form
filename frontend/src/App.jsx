import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Farms from './pages/Farms';
import Crops from './pages/Crops';
import Weather from './pages/Weather';
import Soil from './pages/Soil';
import Disease from './pages/Disease';
import Recommendation from './pages/Recommendation';
import Marketplace from './pages/Marketplace';
import Irrigation from './pages/Irrigation';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Help from './pages/Help';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import { useAuth } from './context/AuthContext';
import AppShell from './layouts/AppShell';

function ModulePreview({ title }) {
  return <div className="card flex min-h-[360px] items-center justify-center p-8 text-center"><div><p className="eyebrow mb-2">SmartAgro workspace</p><h2 className="text-2xl font-bold text-ink">{title}</h2><p className="mt-2 text-sm text-muted">The navigation shell is ready. This workspace will be connected to live farm data in its implementation phase.</p></div></div>;
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Routes><Route path="/register" element={<Register />} /><Route path="*" element={<Login />} /></Routes>;
  return <AppShell sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/farms" element={<Farms />} />
      <Route path="/crops" element={<Crops />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/soil" element={<Soil />} />
      <Route path="/disease" element={<Disease />} />
      <Route path="/assistant" element={<Recommendation />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/irrigation" element={<Irrigation />} />
      <Route path="/harvests" element={<Reports />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/help" element={<Help />} />
      <Route path="/admin" element={user?.role === 'Admin' ? <Admin /> : <ModulePreview title="Admin access required" />} />
      <Route path="*" element={<ModulePreview title="Smart farming module" />} />
    </Routes>
  </AppShell>;
}
