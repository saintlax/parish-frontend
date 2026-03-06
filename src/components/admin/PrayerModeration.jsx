import { useState } from 'react';
import { Check, X, Clock, EyeOff } from 'lucide-react';

export default function PrayerModeration() {
  // In a real app, fetch these from GET /api/admin/prayers/pending
  const [pendingPrayers, setPendingPrayers] = useState([
    { id: 101, user: 'Obinna O.', intent: 'Praying for my business to grow this month.', type: 'Public' },
    { id: 102, user: 'Anonymous', intent: 'Private Intention: Family healing.', type: 'Private' }
  ]);

  const handleAction = (id, status) => {
    // API Call: axios.patch(`/api/admin/prayers/${id}`, { status })
    setPendingPrayers(pendingPrayers.filter(p => p.id !== id));
  };

  return (
    <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-stone-100 bg-stone-50/50">
        <h3 className="font-bold flex items-center gap-2">
          <Clock className="text-primary" size={18} /> Pending Moderation
        </h3>
      </div>
      
      <div className="divide-y divide-stone-100">
        {pendingPrayers.length === 0 ? (
          <p className="p-10 text-center text-stone-400 italic">No pending requests to review.</p>
        ) : (
          pendingPrayers.map((prayer) => (
            <div key={prayer.id} className="p-6 flex flex-col md:flex-row justify-between gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{prayer.user}</span>
                  {prayer.type === 'Private' && (
                    <span className="flex items-center gap-1 text-[10px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full uppercase">
                      <EyeOff size={10} /> Internal Only
                    </span>
                  )}
                </div>
                <p className="text-stone-600 text-sm">"{prayer.intent}"</p>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => handleAction(prayer.id, 'rejected')}
                  className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <X size={20} />
                </button>
                <button 
                  onClick={() => handleAction(prayer.id, 'approved')}
                  className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-green-600 transition-all"
                >
                  <Check size={18} /> Approve
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}