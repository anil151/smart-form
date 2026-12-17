import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  FileImage,
  ImagePlus,
  Leaf,
  LoaderCircle,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Upload,
  X,
} from 'lucide-react';

const demoRecommendations = [
  {
    crop: 'Rice',
    score: 92,
    tag: 'Best match',
    color: '#166534',
    soft: '#DCFCE7',
    reason: 'Strong fit for your Kharif season, soil profile, and available water.',
    advice: 'Use a short-duration variety and keep the nursery area well-drained.',
  },
  {
    crop: 'Maize',
    score: 84,
    tag: 'Good option',
    color: '#0369A1',
    soft: '#E0F2FE',
    reason: 'Good sunlight requirement and a flexible harvest window for this farm.',
    advice: 'Add compost before sowing and plan irrigation during the tasseling stage.',
  },
  {
    crop: 'Tomato',
    score: 78,
    tag: 'Consider',
    color: '#B45309',
    soft: '#FEF3C7',
    reason: 'Promising market value if drainage and disease monitoring are consistent.',
    advice: 'Use raised beds and inspect leaves weekly for early disease symptoms.',
  },
];

function Recommendation() {
  const inputRef = useRef(null);
  const [images, setImages] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [farm, setFarm] = useState('Green Valley Farm');
  const [season, setSeason] = useState('Kharif');
  const [soil, setSoil] = useState('Black soil');
  const [water, setWater] = useState('Good');
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const addImages = (files) => {
    const validFiles = Array.from(files || []).filter((file) =>
      ['image/jpeg', 'image/png', 'image/webp'].includes(file.type),
    );
    const nextImages = validFiles.map((file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
      file,
      url: URL.createObjectURL(file),
    }));
    setImages((current) => [...current, ...nextImages]);
    setShowResults(false);
  };

  const removeImage = (id) => {
    setImages((current) => {
      const image = current.find((item) => item.id === id);
      if (image) URL.revokeObjectURL(image.url);
      return current.filter((item) => item.id !== id);
    });
    setShowResults(false);
  };

  const getRecommendations = () => {
    if (!images.length) return;
    setLoading(true);
    setShowResults(false);
    window.setTimeout(() => {
      setLoading(false);
      setShowResults(true);
    }, 850);
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
        <div className="relative px-6 py-7 sm:px-8" style={{ background: 'linear-gradient(120deg, #064e3b 0%, #166534 58%, #65a30d 100%)' }}>
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="relative max-w-3xl text-white">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-lime-200"><Sparkles size={17} /> Smart crop recommendation</div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Choose the right crop for your field</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50 sm:text-base">Upload one or more field images and combine them with your farm conditions to get a practical crop shortlist.</p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-emerald-50">
              <span className="rounded-full bg-white/15 px-3 py-2">Demo data</span>
              <span className="rounded-full bg-white/15 px-3 py-2">AI-ready workflow</span>
              <span className="rounded-full bg-white/15 px-3 py-2">JPG, PNG, WEBP</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Step 1</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">Add field images</h2>
              <p className="mt-1 text-sm text-slate-500">Use one or more clear photos of your field, soil, or current crop.</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700"><FileImage size={22} /></div>
          </div>

          <button
            type="button"
            className={`mt-5 flex min-h-44 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 text-center transition ${dragging ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50/50'}`}
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => { event.preventDefault(); setDragging(false); addImages(event.dataTransfer.files); }}
          >
            <span className="rounded-2xl bg-white p-3 text-emerald-700 shadow-sm"><Upload size={25} /></span>
            <span className="mt-3 text-sm font-bold text-slate-800">Drop images here or browse files</span>
            <span className="mt-1 text-xs text-slate-500">You can select multiple images · Maximum 5 MB each</span>
          </button>
          <input ref={inputRef} className="hidden" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => addImages(event.target.files)} />

          {images.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {images.map((image) => (
                <div key={image.id} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img src={image.url} alt={image.file.name} className="h-28 w-full object-cover" />
                  <button type="button" aria-label={`Remove ${image.file.name}`} onClick={() => removeImage(image.id)} className="absolute right-2 top-2 rounded-full bg-slate-950/75 p-1.5 text-white opacity-0 transition group-hover:opacity-100"><X size={14} /></button>
                  <p className="truncate px-2 py-2 text-xs font-medium text-slate-600">{image.file.name}</p>
                </div>
              ))}
              <button type="button" onClick={() => inputRef.current?.click()} className="flex h-[158px] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50 text-xs font-bold text-emerald-700"><ImagePlus size={22} /><span className="mt-2">Add another</span></button>
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Step 2</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">Tell us about the field</h2>
            <p className="mt-1 text-sm text-slate-500">These details improve the recommendation quality.</p>
          </div>
          <div className="mt-5 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">Farm<select value={farm} onChange={(event) => setFarm(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium outline-none focus:border-emerald-500"><option>Green Valley Farm</option><option>Sunrise Fields</option><option>Ravi's Greenhouse</option></select></label>
            <label className="block text-sm font-semibold text-slate-700">Growing season<select value={season} onChange={(event) => setSeason(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium outline-none focus:border-emerald-500"><option>Kharif</option><option>Rabi</option><option>Summer</option></select></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-700">Soil type<select value={soil} onChange={(event) => setSoil(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium outline-none focus:border-emerald-500"><option>Black soil</option><option>Red loam</option><option>Sandy loam</option><option>Clay</option></select></label>
              <label className="block text-sm font-semibold text-slate-700">Water availability<select value={water} onChange={(event) => setWater(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium outline-none focus:border-emerald-500"><option>Good</option><option>Limited</option></select></label>
            </div>
          </div>
          <button type="button" disabled={!images.length || loading} onClick={getRecommendations} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300">
            {loading ? <><LoaderCircle className="animate-spin" size={18} /> Analysing field images...</> : <><Sparkles size={18} /> Get crop recommendations <ArrowRight size={17} /></>}
          </button>
          {!images.length && <p className="mt-2 text-center text-xs text-amber-700">Add at least one image to enable recommendations.</p>}
        </section>
      </div>

      {showResults && (
        <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Step 3 · Demo analysis</p><h2 className="mt-1 text-2xl font-bold text-slate-900">Recommended crops for {farm}</h2><p className="mt-1 text-sm text-slate-500">Based on {images.length} image{images.length > 1 ? 's' : ''}, {season} season, {soil}, and {water.toLowerCase()} water availability.</p></div>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700 sm:self-auto"><ShieldCheck size={15} /> Demo data · Verify locally</span>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {demoRecommendations.map((item, index) => (
              <article key={item.crop} className="rounded-2xl border border-slate-200 p-4" style={{ borderTop: `4px solid ${item.color}` }}>
                <div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><div className="rounded-xl p-2.5" style={{ backgroundColor: item.soft, color: item.color }}><Sprout size={22} /></div><div><h3 className="font-bold text-slate-900">{item.crop}</h3><p className="text-xs font-semibold" style={{ color: item.color }}>{item.tag}</p></div></div><span className="text-2xl font-extrabold" style={{ color: item.color }}>{item.score}%</span></div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: `${item.score}%`, backgroundColor: item.color }} /></div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{item.reason}</p><div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600"><span className="font-bold text-slate-800">Next step: </span>{item.advice}</div>
                {index === 0 && <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-700"><CheckCircle2 size={16} /> Highest suitability</div>}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center gap-2 font-bold text-slate-900"><MapPin size={18} className="text-emerald-700" /> Farm context</div><p className="mt-2 text-sm leading-6 text-slate-500">Recommendations will be linked to your selected farm and its saved field information.</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center gap-2 font-bold text-slate-900"><Droplets size={18} className="text-sky-600" /> Water-aware choices</div><p className="mt-2 text-sm leading-6 text-slate-500">Water availability helps prioritize resilient crops and irrigation-friendly options.</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center gap-2 font-bold text-slate-900"><Sun size={18} className="text-amber-500" /> Seasonal planning</div><p className="mt-2 text-sm leading-6 text-slate-500">Season, soil, and image signals work together to create a practical shortlist.</p></div>
      </section>
    </div>
  );
}

export default Recommendation;
