import { useState } from 'react';
import { Heart, Droplets, BookOpen, Send } from 'lucide-react';

export default function SacramentRegistration() {
  const [activeTab, setActiveTab] = useState('Baptism');
  
  const sacraments = {
    Baptism: { icon: <Droplets />, color: 'text-blue-600', fields: ['Child\'s Full Name', 'Godparent Names'] },
    Communion: { icon: <BookOpen />, color: 'text-primary', fields: ['Student Name', 'School/Grade', 'Prior Baptism Parish'] },
    Marriage: { icon: <Heart />, color: 'text-parish-gold', fields: ['Groom Name', 'Bride Name', 'Proposed Wedding Date'] }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
      {/* Tab Switcher */}
      <div className="flex border-b border-stone-100">
        {Object.keys(sacraments).map((s) => (
          <button
            key={s}
            onClick={() => setActiveTab(s)}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition-all ${
              activeTab === s ? 'bg-primary text-white' : 'text-stone-400 hover:bg-stone-50'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <form className="p-8 space-y-6">
        <h3 className="text-2xl font-serif">Register for {activeTab}</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {sacraments[activeTab].fields.map(field => (
            <div key={field} className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-stone-400">{field}</label>
              <input type="text" className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
            </div>
          ))}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Contact Phone</label>
            <input type="tel" className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>

        <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl text-sm text-stone-600 italic">
          Note: After submitting, a priest or coordinator will contact you to schedule an initial interview.
        </div>

        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all shadow-lg shadow-primary/20">
          <Send size={18} /> Submit Registration
        </button>
      </form>
    </div>
  );
}