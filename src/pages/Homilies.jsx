import { PlayCircle, Headphones } from 'lucide-react';

const mockHomilies = [
  { id: 1, title: "The Weight of Mercy", date: "March 1, 2026", duration: "14:20" },
  { id: 2, title: "Lent: A Journey Inward", date: "Feb 22, 2026", duration: "11:05" },
  { id: 3, title: "Lent: Road to calvary", date: "Feb 28, 2026", duration: "12:05" },
];

export default function Homilies() {
  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <div className="flex items-center gap-3 mb-12">
        <Headphones className="text-primary" size={32} />
        <h2 className="text-4xl font-serif font-bold">Word & Spirit</h2>
      </div>
      <div className="space-y-4">
        {mockHomilies.map(h => (
          <div key={h.id} className="flex items-center justify-between p-6 bg-white border border-stone-200 rounded-xl hover:border-primary group transition-all cursor-pointer">
            <div>
              <p className="text-xs font-bold text-primary uppercase mb-1">{h.date}</p>
              <h3 className="text-xl font-bold group-hover:text-primary">{h.title}</h3>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-stone-400 text-sm">{h.duration}</span>
              <PlayCircle className="text-stone-300 group-hover:text-primary" size={40} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}