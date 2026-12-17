import { NavLink, useNavigate } from 'react-router-dom';
import { Bell, CircleHelp, CloudSun, Droplets, FileBarChart, Leaf, LogOut, ShieldCheck, Sprout, Store, Tractor, UserRound, Wheat } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  ['Dashboard', '/', Leaf], ['My Farm', '/farms', Sprout], ['Soil Monitor', '/soil', Droplets], ['Weather Forecast', '/weather', CloudSun], ['Crop Disease Detection', '/disease', Wheat], ['Crop Recommendation', '/assistant', Leaf], ['Market Place', '/marketplace', Store], ['Irrigation Control', '/irrigation', Tractor], ['Reports & Analytics', '/harvests', FileBarChart], ['Notifications', '/notifications', Bell], ['Profile Settings', '/profile', UserRound], ['Help & Support', '/help', CircleHelp]
];

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { user } = useAuth();
  const adminLink = user?.role === 'Admin' ? [['Admin Panel', '/admin', ShieldCheck]] : [];
  const handleLogout = () => { logout(); onClose(); navigate('/login'); };
  return <aside style={{ background: 'linear-gradient(180deg, #064e3b 0%, #075b45 55%, #073f32 100%)' }} className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col overflow-hidden text-white shadow-xl transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
    <div className="relative flex h-[112px] flex-col justify-center border-b border-white/10 px-6"><button onClick={() => navigate('/')} className="flex items-center gap-2 text-left"><span className="relative text-lime-300"><Leaf size={38} strokeWidth={1.7} /><Leaf size={24} className="absolute -bottom-1 -right-3 rotate-45" /></span><span><span className="block text-[21px] font-extrabold leading-none tracking-tight">Smart</span><span className="block text-[21px] font-extrabold leading-none tracking-tight text-lime-300">Farming</span></span></button><p className="mt-2 pl-11 text-[10px] tracking-wide text-green-100">Grow Smart · Farm Better</p></div>
    <nav className="flex-1 overflow-y-auto px-3 py-4"><div className="space-y-1">{[...links, ...adminLink].map(([label, path, Icon]) => <NavLink key={path} to={path} onClick={onClose} className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium transition ${isActive ? 'bg-lime-500 text-white shadow-lg shadow-lime-900/20' : 'text-green-50/90 hover:bg-white/10 hover:text-white'}`}><Icon size={18} strokeWidth={1.8} /><span className="flex-1">{label}</span>{label === 'Notifications' && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold">3</span>}</NavLink>)}</div></nav>
    <div className="px-3 pb-3"><button onClick={handleLogout} className="flex w-full items-center justify-center gap-2 rounded-full border border-green-300/30 bg-white/10 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"><LogOut size={16} />Logout</button></div>
    <div className="relative h-[104px] overflow-hidden bg-gradient-to-t from-[#0b382c] to-[#2e8a54] px-4 pt-4"><div className="absolute -bottom-10 -left-4 h-20 w-48 rounded-[50%] bg-lime-500/50 blur-xl" /><div className="absolute bottom-0 right-2 text-5xl">🚜</div><div className="absolute bottom-0 left-1 h-10 w-56 bg-gradient-to-t from-green-900/60 to-transparent" /></div>
  </aside>;
}
