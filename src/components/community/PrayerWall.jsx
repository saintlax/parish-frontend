// import { PrayingHands } from 'lucide-react'; // or similar icon
import { useState } from 'react';

export default function PrayerWall() {
  const [prayers, setPrayers] = useState([
    { id: 1, intent: "For the healing of Maria S.", count: 12 },
    { id: 2, intent: "For those suffering from loneliness.", count: 45 }
  ]);

  return (
    <div className="space-y-4">
      <h3 className="font-serif text-2xl mb-4">Parish Prayer Intentions</h3>
      {prayers.map(p => (
        <div key={p.id} className="p-4 bg-stone-50 rounded-lg flex justify-between items-center">
          <p className="italic text-stone-700">"{p.intent}"</p>
          <button className="flex items-center gap-2 text-primary text-sm font-bold bg-white px-3 py-1 rounded-full shadow-sm border border-stone-200">
            Amen ({p.count})
          </button>
        </div>
      ))}
    </div>
  );
}