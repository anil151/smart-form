import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
export default function StatCard({ label, value, change, detail, icon: Icon, tone = 'green' }) {
  const tones = { green: 'bg-light-green text-forest', blue: 'bg-sky-50 text-info', yellow: 'bg-yellow-50 text-warning', purple: 'bg-violet-50 text-violet-600' };
  const positive = !change?.startsWith('-');
  return <div className="card p-5"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-muted">{label}</p><p className="mt-2 text-2xl font-bold tracking-tight text-ink">{value}</p></div><span className={`rounded-xl p-2.5 ${tones[tone]}`}><Icon size={20} /></span></div><div className="mt-4 flex items-center gap-2 text-xs"><span className={`flex items-center gap-0.5 font-semibold ${positive ? 'text-forest' : 'text-danger'}`}>{positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</span><span className="text-muted">{detail}</span></div></div>;
}
