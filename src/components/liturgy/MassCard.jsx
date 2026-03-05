import { motion } from 'framer-motion';
import { Clock, User, Church } from 'lucide-react';

export default function MassCard({ time, type, priest, isLive }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="relative p-6 bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden"
    >
      {isLive && (
        <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] px-3 py-1 font-bold uppercase tracking-widest">
          Live Now
        </div>
      )}
      
      <div className="flex items-start gap-4">
        <div className="p-3 bg-amber-50 rounded-lg text-amber-700">
          <Clock size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-stone-900">{time}</h3>
          <div className="flex items-center gap-2 mt-1 text-stone-500">
            <Church size={14} />
            <span className="text-sm font-medium uppercase tracking-tight">{type}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-stone-400">
          <User size={16} />
          <span className="text-sm italic">{priest}</span>
        </div>
        <button className="text-amber-700 text-sm font-bold hover:underline">
          View Details
        </button>
      </div>
    </motion.div>
  );
}