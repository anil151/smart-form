import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Leaf, Menu, Search, User, X } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const searchRoutes = [['farm', '/farms'], ['crop', '/crops'], ['weather', '/weather'], ['soil', '/soil'], ['disease', '/disease'], ['recommend', '/assistant'], ['market', '/marketplace'], ['irrigation', '/irrigation'], ['report', '/harvests'], ['notification', '/notifications'], ['profile', '/profile'], ['help', '/help'], ['admin', '/admin']];

export default function AppShell({ children, sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [search, setSearch] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const isDashboard = location.pathname === '/';
  const handleSearch = (event) => {
    if (event.key !== 'Enter') return;
    const query = search.trim().toLowerCase();
    const match = searchRoutes.find(([term]) => query.includes(term));
    if (match) { navigate(match[1]); setSearch(''); }
  };
  return <div className="min-h-screen bg-canvas">
    <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    {sidebarOpen && <button aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden" />}
    <div className="min-h-screen lg:pl-[258px]" style={{ backgroundColor: '#f3f7fb' }}>
      <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-[#f3f7fb]/95 px-4 backdrop-blur sm:px-8">
        <div className="flex items-center gap-3"><button onClick={() => setSidebarOpen(!sidebarOpen)} className="rounded-xl p-2 text-muted hover:bg-slate-100 lg:hidden" aria-label="Toggle navigation">{sidebarOpen ? <X size={22} /> : <Menu size={22} />}</button><div className="flex items-center gap-2 lg:hidden"><span className="rounded-lg bg-forest p-1.5 text-white"><Leaf size={16} /></span><span className="font-bold text-forest">Smart Farming</span></div><div className="hidden items-center gap-2 text-sm text-muted sm:flex"><span>Workspace</span><span>/</span><span className="font-medium text-ink">{isDashboard ? 'Overview' : 'Farm intelligence'}</span></div></div>
        <div className="flex items-center gap-2 sm:gap-4"><label className="hidden h-10 w-56 items-center gap-2 rounded-xl border border-border bg-white px-3 text-sm text-muted focus-within:border-emerald-500 md:flex"><Search size={17} /><input aria-label="Search anything" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={handleSearch} placeholder="Search anything..." className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted" /></label><button onClick={() => navigate('/notifications')} aria-label="Notifications" className="relative rounded-xl p-2.5 text-muted hover:bg-slate-100"><Bell size={20} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-warning ring-2 ring-white" /></button><div className="relative"><button onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen} className="flex items-center gap-2 border-l border-border pl-3 text-left"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-light-green text-forest"><User size={18} /></span><span className="hidden sm:block"><span className="block text-sm font-semibold">{user?.name || 'Farmer'}</span><span className="block text-xs text-muted">{user?.role || 'Farmer'}</span></span><ChevronDown size={16} className={`hidden text-muted transition-transform sm:block ${profileOpen ? 'rotate-180' : ''}`} /></button>{profileOpen && <div className="absolute right-0 top-12 z-50 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"><button type="button" onClick={() => { setProfileOpen(false); navigate('/profile'); }} className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">Profile settings</button><button type="button" onClick={() => { logout(); setProfileOpen(false); navigate('/login'); }} className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50">Logout</button></div>}</div></div>
      </header>
      <main className="mx-auto max-w-[1600px] p-4 sm:p-8">{children}</main>
    </div>
  </div>;
}
