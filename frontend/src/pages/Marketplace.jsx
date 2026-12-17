import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, CalendarDays, ChevronRight, IndianRupee, MapPin, Search, ShoppingBag, Store, TrendingUp } from 'lucide-react';

const prices = [
  { crop: 'Wheat', market: 'Lasalgaon APMC', price: '₹2,150', unit: 'per quintal', change: '+1.8%', direction: 'up', grade: 'A grade', updated: 'Today, 10:15 AM' },
  { crop: 'Rice', market: 'Nashik Central Market', price: '₹2,200', unit: 'per quintal', change: '+2.5%', direction: 'up', grade: 'Premium', updated: 'Today, 9:40 AM' },
  { crop: 'Cotton', market: 'Malegaon Market', price: '₹6,200', unit: 'per quintal', change: '-0.5%', direction: 'down', grade: 'Medium staple', updated: 'Yesterday, 4:20 PM' },
  { crop: 'Maize', market: 'Yeola APMC', price: '₹1,850', unit: 'per quintal', change: '+1.2%', direction: 'up', grade: 'Dry grain', updated: 'Today, 8:55 AM' },
  { crop: 'Onion', market: 'Lasalgaon APMC', price: '₹1,640', unit: 'per quintal', change: '+4.1%', direction: 'up', grade: 'Export quality', updated: 'Today, 11:05 AM' },
  { crop: 'Tomato', market: 'Nashik Central Market', price: '₹2,480', unit: 'per quintal', change: '-1.4%', direction: 'down', grade: 'Fresh harvest', updated: 'Yesterday, 3:10 PM' },
];

const cropStyles = { Wheat: ['🌾', '#FEF3C7'], Rice: ['🌿', '#DCFCE7'], Cotton: ['🌼', '#E0F2FE'], Maize: ['🌽', '#FEF3C7'], Onion: ['🧅', '#FCE7F3'], Tomato: ['🍅', '#FEE2E2'] };

function Marketplace() {
  const [search, setSearch] = useState('');
  const [market, setMarket] = useState('All markets');
  const [watchlist, setWatchlist] = useState(['Rice', 'Onion']);
  const filteredPrices = useMemo(() => prices.filter((item) => `${item.crop} ${item.market}`.toLowerCase().includes(search.toLowerCase()) && (market === 'All markets' || item.market === market)), [search, market]);

  const toggleWatch = (crop) => setWatchlist((current) => current.includes(crop) ? current.filter((item) => item !== crop) : [...current, crop]);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
        <div className="relative px-6 py-7 sm:px-8" style={{ background: 'linear-gradient(120deg, #064e3b 0%, #166534 58%, #65a30d 100%)' }}>
          <div className="absolute -right-8 -top-16 h-52 w-52 rounded-full bg-white/10" />
          <div className="relative flex flex-col justify-between gap-5 text-white lg:flex-row lg:items-end">
            <div><div className="mb-3 flex items-center gap-2 text-sm font-semibold text-lime-200"><Store size={17} /> SmartAgro marketplace</div><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Know the market before you sell</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50 sm:text-base">Track local crop prices, compare nearby markets, and plan your harvest with confidence.</p></div>
            <div className="rounded-2xl bg-white/15 p-4 text-sm"><p className="text-emerald-100">Your watchlist</p><p className="mt-1 text-2xl font-extrabold">{watchlist.length} crops</p></div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[['Market index', '+2.4%', 'up', 'Across tracked crops'], ['Best mover', 'Onion +4.1%', 'up', 'Lasalgaon APMC'], ['Average price', '₹2,753', 'neutral', 'Per quintal'], ['Last update', '12 min ago', 'neutral', 'Demo data']].map(([label, value, direction, detail]) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{label}</p><div className="mt-3 flex items-center gap-2"><p className="text-xl font-extrabold text-slate-900">{value}</p>{direction === 'up' && <ArrowUpRight size={18} className="text-emerald-600" />}</div><p className="mt-1 text-xs text-slate-500">{detail}</p></div>)}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Live-style price board</p><h2 className="mt-1 text-2xl font-bold text-slate-900">Today’s crop prices</h2><p className="mt-1 text-sm text-slate-500">Demo data · Connect an approved market data source for live prices.</p></div><div className="flex flex-col gap-3 sm:flex-row"><label className="relative"><Search size={17} className="absolute left-3 top-3 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search crop or market" className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 sm:w-56" /></label><select value={market} onChange={(event) => setMarket(event.target.value)} className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700 outline-none focus:border-emerald-500"><option>All markets</option><option>Lasalgaon APMC</option><option>Nashik Central Market</option><option>Malegaon Market</option><option>Yeola APMC</option></select></div></div>
        <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[720px] text-left"><thead><tr className="border-b border-slate-100 text-xs uppercase tracking-[0.12em] text-slate-400"><th className="px-3 py-3 font-bold">Crop</th><th className="px-3 py-3 font-bold">Market</th><th className="px-3 py-3 font-bold">Price</th><th className="px-3 py-3 font-bold">Movement</th><th className="px-3 py-3 font-bold">Updated</th><th className="px-3 py-3" /></tr></thead><tbody>{filteredPrices.map((item) => { const style = cropStyles[item.crop]; return <tr key={item.crop} className="border-b border-slate-100 last:border-0 hover:bg-slate-50"><td className="px-3 py-4"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl text-xl" style={{ backgroundColor: style[1] }}>{style[0]}</span><div><p className="font-bold text-slate-900">{item.crop}</p><p className="text-xs text-slate-500">{item.grade}</p></div></div></td><td className="px-3 py-4 text-sm text-slate-600"><div className="flex items-center gap-1.5"><MapPin size={14} className="text-slate-400" />{item.market}</div></td><td className="px-3 py-4"><p className="font-extrabold text-slate-900">{item.price}</p><p className="text-xs text-slate-500">{item.unit}</p></td><td className="px-3 py-4"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${item.direction === 'up' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>{item.direction === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{item.change}</span></td><td className="px-3 py-4 text-xs text-slate-500">{item.updated}</td><td className="px-3 py-4 text-right"><button type="button" onClick={() => toggleWatch(item.crop)} className={`rounded-lg px-3 py-2 text-xs font-bold ${watchlist.includes(item.crop) ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{watchlist.includes(item.crop) ? 'Watching' : 'Watch'}</button></td></tr>; })}</tbody></table>{!filteredPrices.length && <div className="py-10 text-center text-sm text-slate-500">No crop prices match your search.</div>}</div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Price outlook</p><h2 className="mt-1 text-xl font-bold text-slate-900">What is moving?</h2></div><TrendingUp className="text-emerald-600" /></div><div className="mt-5 space-y-4"><div className="rounded-2xl bg-emerald-50 p-4"><div className="flex items-center justify-between"><p className="font-bold text-emerald-900">Onion demand is rising</p><span className="text-sm font-extrabold text-emerald-700">+4.1%</span></div><p className="mt-1 text-sm leading-6 text-emerald-800/80">Export quality onions are showing the strongest movement in the tracked demo markets.</p></div><div className="rounded-2xl bg-red-50 p-4"><div className="flex items-center justify-between"><p className="font-bold text-red-900">Cotton is slightly softer</p><span className="text-sm font-extrabold text-red-600">-0.5%</span></div><p className="mt-1 text-sm leading-6 text-red-800/80">Consider comparing buyer offers before committing the full harvest.</p></div></div></section>
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Selling checklist</p><h2 className="mt-1 text-xl font-bold text-slate-900">Prepare for a better sale</h2></div><ShoppingBag className="text-amber-500" /></div><div className="mt-5 space-y-3 text-sm text-slate-600"><p className="flex items-center gap-3"><span className="rounded-lg bg-emerald-50 p-2 text-emerald-700"><CalendarDays size={16} /></span>Compare prices on the morning of dispatch.</p><p className="flex items-center gap-3"><span className="rounded-lg bg-sky-50 p-2 text-sky-700"><IndianRupee size={16} /></span>Keep grade, quantity, and transport costs ready.</p><p className="flex items-center gap-3"><span className="rounded-lg bg-amber-50 p-2 text-amber-700"><ChevronRight size={16} /></span>Track your preferred markets in the watchlist.</p></div></section>
      </div>
    </div>
  );
}

export default Marketplace;
