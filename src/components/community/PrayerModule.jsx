import { useState } from 'react';
import { MessageSquare, Heart, Send, ShieldCheck } from 'lucide-react';

export default function PrayerModule() {
  const [activeTab, setActiveTab] = useState('wall'); // 'wall' or 'request'
  const [prayers, setPrayers] = useState([
    { id: 1, name: 'Anonymous', intent: 'For the soul of my grandmother who passed last week.', count: 24, date: '2h ago' },
    { id: 2, name: 'Chidi K.', intent: 'Success in my upcoming medical exams.', count: 12, date: '5h ago' },
  ]);

  return (
    <section className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex justify-center gap-4 mb-10">
        <button 
          onClick={() => setActiveTab('wall')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'wall' ? 'bg-primary text-white' : 'bg-stone-100 text-stone-500'}`}
        >
          Prayer Wall
        </button>
        <button 
          onClick={() => setActiveTab('request')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'request' ? 'bg-primary text-white' : 'bg-stone-100 text-stone-500'}`}
        >
          Request Prayer
        </button>
      </div>

      {activeTab === 'wall' ? (
        <div className="grid gap-4">
          {prayers.map((p) => (
            <div key={p.id} className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{p.name}</p>
                <p className="text-stone-700 italic">"{p.intent}"</p>
                <p className="text-[10px] text-stone-400 mt-2">{p.date}</p>
              </div>
              <button className="flex items-center gap-2 bg-stone-50 hover:bg-primary/10 hover:text-primary px-4 py-2 rounded-xl transition-colors group">
                <Heart size={18} className="group-active:scale-125 transition-transform" />
                <span className="font-bold text-sm">Amen ({p.count})</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <form className="bg-white p-8 rounded-3xl border border-stone-200 shadow-xl space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-stone-400 tracking-widest">Your Prayer Intention</label>
            <textarea 
              rows="4" 
              placeholder="How can our parish family pray for you?"
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none"
            ></textarea>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
             <input type="checkbox" id="anon" className="accent-primary" />
             <label htmlFor="anon" className="text-sm text-stone-500">Post anonymously on the wall</label>
          </div>

          <div className="p-4 bg-stone-50 rounded-xl flex gap-3 items-start">
            <ShieldCheck className="text-primary shrink-0" size={20} />
            <p className="text-xs text-stone-500 leading-relaxed">
              All requests are moderated by the Parish Office. Private requests will be shared only with our Intercessory Prayer Group.
            </p>
          </div>

          <button className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
            <Send size={18} /> Submit to the Altar
          </button>
        </form>
      )}
    </section>
  );
}