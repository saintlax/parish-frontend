import { BookOpen, UtensilsCrossed, ShieldCheck } from 'lucide-react';

export default function CommunionModule() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* First Holy Communion Prep */}
      <div className="p-8 bg-white rounded-3xl border border-stone-100 shadow-sm">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
          <BookOpen size={24} />
        </div>
        <h3 className="text-2xl mb-4 font-serif">First Holy Communion</h3>
        <p className="text-stone-600 mb-6 text-sm">
          Our 2-year preparation program for children (Grades 1-2) begins every September.
        </p>
        <button className="text-primary font-bold text-sm flex items-center gap-2 hover:underline">
          View Curriculum & Dates →
        </button>
      </div>

      {/* For Homebound Parishioners */}
      <div className="p-8 bg-primary text-white rounded-3xl shadow-xl">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white mb-6">
          <UtensilsCrossed size={24} />
        </div>
        <h3 className="text-2xl mb-4 font-serif">Homebound Ministry</h3>
        <p className="text-stone-100/80 mb-6 text-sm">
          Unable to attend Mass due to illness or age? Our Extraordinary Ministers will bring the Eucharist to you.
        </p>
        <button className="bg-white text-primary px-6 py-2 rounded-full font-bold text-sm">
          Request a Visit
        </button>
      </div>
    </div>
  );
}