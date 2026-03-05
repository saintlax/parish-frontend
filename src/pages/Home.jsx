import { ArrowRight, MapPin, Calendar } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center px-6 overflow-hidden bg-stone-900">
        <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Where Tradition Meets Community</h1>
          <p className="text-xl md:text-2xl font-light mb-10 text-stone-200">Join us for Liturgy in the heart of the city.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-amber-600 px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all">
              Plan Your Visit <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Quick Info Grid */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-12">
        <div className="text-center">
          <MapPin className="mx-auto text-amber-600 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Location</h3>
          <p className="text-stone-600 italic">123 Grace Way, Cathedral District</p>
        </div>
        <div className="text-center">
          <Calendar className="mx-auto text-amber-600 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Next Mass</h3>
          <p className="text-stone-600 italic">Sunday at 9:00 AM & 11:00 AM</p>
        </div>
      </section>
    </div>
  );
}