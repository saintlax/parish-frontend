import { useLiturgy } from '../../hooks/useLiturgy';

export default function LiturgyDebugger() {
  // Only show in development mode
  if (import.meta.env.PROD) return null;

  const { name, setDebugSeason } = useLiturgy();
  const options = ['Ordinary Time', 'Lent', 'Easter', 'Pentecost'];

  return (
    <div className="fixed bottom-4 right-4 z-[9999] bg-white border-2 border-stone-900 p-4 rounded-xl shadow-2xl">
      <p className="text-[10px] font-bold uppercase mb-2 text-stone-400 tracking-tighter">Liturgy Debugger</p>
      <div className="flex gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => setDebugSeason(opt)}
            className={`px-3 py-1 text-xs rounded-full border ${
              name === opt ? 'bg-stone-900 text-white' : 'bg-stone-100'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <button 
        onClick={() => { localStorage.removeItem('parish_debug_season'); window.location.reload(); }}
        className="mt-3 text-[10px] underline text-red-500 block w-full text-center"
      >
        Reset to System Date
      </button>
    </div>
  );
}