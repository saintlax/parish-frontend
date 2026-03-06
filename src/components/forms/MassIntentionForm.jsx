import { useState } from 'react';
import { Calendar as CalendarIcon, User, Church, CreditCard } from 'lucide-react';

export default function MassIntentionForm() {
  const [formData, setFormData] = useState({
    intendedFor: '',
    type: 'Memorial', // Memorial, Thanksgiving, Birthday, Special Intention
    requestedBy: '',
    preferredDate: '',
    massTime: 'Morning (6:30 AM)',
  });

  const massTypes = ['Memorial', 'Thanksgiving', 'Birthday', 'Healing', 'Special Intention'];

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="bg-primary p-6 text-white text-center">
        <h3 className="text-2xl font-serif">Book a Mass Intention</h3>
        <p className="text-primary-100 text-sm">Offer a sacrifice for your loved ones</p>
      </div>

      <form className="p-8 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Intention Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2">
              <User size={14} /> Name of Intention
            </label>
            <input 
              type="text" 
              placeholder="e.g. Late Mr. John Doe"
              className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none"
              onChange={(e) => setFormData({...formData, intendedFor: e.target.value})}
            />
          </div>

          {/* Type Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Intention Type</label>
            <select className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none">
              {massTypes.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2">
              <CalendarIcon size={14} /> Preferred Date
            </label>
            <input 
              type="date" 
              className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none"
              onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
            />
          </div>

          {/* Time Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2">
              <Church size={14} /> Mass Time
            </label>
            <select className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none">
              <option>Morning (6:30 AM)</option>
              <option>Mid-Day (12:00 PM)</option>
              <option>Evening (6:00 PM)</option>
            </select>
          </div>
        </div>

        {/* Stipend Info */}
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4 items-center">
          <div className="p-3 bg-amber-500 text-white rounded-full">
            <CreditCard size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-amber-900">Recommended Stipend: ₦1,000</p>
            <p className="text-xs text-amber-700 leading-tight">Proceeding to secure payment after submission.</p>
          </div>
        </div>

        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-xl transition-all">
          Proceed to Stipend Payment
        </button>
      </form>
    </div>
  );
}