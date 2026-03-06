import { useState } from 'react';
import { Send, FileText, User, Calendar } from 'lucide-react';
import axios from 'axios';

export default function RecordRequestForm() {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    parentNames: '',
    sacramentType: 'Baptism', // Baptism, Communion, Confirmation, Marriage
    approximateDate: '',
    reason: '',
    email: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // Points to your Node.js API (adjust URL as needed)
      await axios.post('http://localhost:5000/api/v1/records/request', formData);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center p-12 bg-green-50 rounded-3xl border border-green-100">
        <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6">
          <FileText size={32} />
        </div>
        <h2 className="text-2xl font-serif text-green-900 mb-2">Request Received</h2>
        <p className="text-green-700">The parish office has been notified. Please allow 5-7 business days for processing.</p>
        <button onClick={() => setStatus('idle')} className="mt-6 text-green-800 font-bold underline">Submit another request</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-stone-100 space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2">
            <User size={14} /> Full Name on Record
          </label>
          <input 
            type="text" 
            required
            className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
          />
        </div>

        {/* Date of Birth */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2">
            <Calendar size={14} /> Date of Birth
          </label>
          <input 
            type="date" 
            required
            className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none"
            onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Sacrament Requested</label>
        <select 
          className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none"
          onChange={(e) => setFormData({...formData, sacramentType: e.target.value})}
        >
          <option>Baptism</option>
          <option>First Holy Communion</option>
          <option>Confirmation</option>
          <option>Holy Matrimony</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Your Contact Email</label>
        <input 
          type="email" 
          required
          placeholder="To notify you when ready"
          className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-primary outline-none"
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
      </div>

      <button 
        type="submit" 
        disabled={status === 'loading'}
        className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending...' : <><Send size={18} /> Submit Request</>}
      </button>
      
      {status === 'error' && <p className="text-red-600 text-center text-sm">Something went wrong. Please call the office.</p>}
    </form>
  );
}