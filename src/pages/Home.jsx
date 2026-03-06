import { ArrowRight, MapPin, Calendar, Play, Heart } from 'lucide-react';
import ScheduleModule from '../components/liturgy/ScheduleModule';
import PrayerWall from '../components/community/PrayerWall';
import WeddingModule from '../components/sacraments/WeddingModule';
import CommunionModule from '../components/liturgy/CommunionModule';
import { Link } from 'react-router-dom';
import PrayerModule from '../components/community/PrayerModule';
export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center px-6 overflow-hidden bg-stone-900">
        {/* <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&q=80')] bg-cover bg-center" /> */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        >
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Where Tradition Meets Community</h1>
          <p className="text-xl md:text-2xl font-light mb-10 text-stone-200">Join us for Liturgy in the heart of the city.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-primary px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all">
              Plan Your Visit <ArrowRight size={20} />
            </button>
            <button className="border border-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all">
              <Play size={20} fill="currentColor" /> Watch Live
            </button>
          </div>
        </div>
      </section>
      {/* 2. Unified Schedule Module (Mass & Confession) */}
      <section className="max-w-7xl mx-auto px-6">
        <ScheduleModule />
      </section>

      {/* 3. Daily Readings & Prayer Wall Section */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 py-10">
        <div className="md:col-span-2">
          <PrayerWall />
        </div>

        {/* Daily Readings Integration */}
        <div className="bg-primary/5 p-8 rounded-3xl border border-primary/20">
          <h3 className="text-primary uppercase tracking-widest text-xs font-bold mb-4">Daily Readings</h3>
          <p className="font-serif text-xl mb-2">Thursday of the Second Week of Lent</p>
          <p className="text-stone-500 italic mb-4">"The Rich Man and Lazarus"</p>
          <a href="#" className="text-primary font-bold text-sm hover:underline">Read Full Text →</a>
        </div>
      </section>

      {/* 4. Smart Giving CTA */}
      <section className="bg-stone-900 py-20 text-center text-white">
        <div className="max-w-2xl mx-auto px-6">
          <Heart className="mx-auto text-primary mb-6" size={48} />
          <h2 className="text-white text-4xl mb-4">Support Our Mission</h2>
          <p className="text-stone-400 mb-8">Your generosity sustains our sacraments, our service, and our sanctuary.</p>
          <button className="bg-primary px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            Give Online Now
          </button>
        </div>
      </section>

      <Link to="/register">
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-center text-4xl mb-16">Sacramental Life</h2>
          <CommunionModule />
          <div className="mt-12">
            <WeddingModule />
          </div>
        </section>
      </Link>

      <section className="bg-stone-50 py-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif">Community Intentions</h2>
          <p className="text-stone-500 mt-2">"For where two or three are gathered in my name, I am there."</p>
        </div>
        <PrayerModule />
      </section>

      {/* Quick Info Grid */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-12">
        <div className="text-center">
          <MapPin className="mx-auto text-primary mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Location</h3>
          <p className="text-stone-600 italic">123 Grace Way, Cathedral District</p>
        </div>
        <div className="text-center">
          <Calendar className="mx-auto text-primary mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Next Mass</h3>
          <p className="text-stone-600 italic">Sunday at 9:00 AM & 11:00 AM</p>
        </div>
      </section>
    </div>
  );
}