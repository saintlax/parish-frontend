import SacramentRegistration from '../components/forms/SacramentRegistration';

export default function Register() {
  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-serif mb-4">Sacramental Life</h1>
        <p className="text-stone-500 text-lg">Begin your journey in faith or prepare for your vocation.</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <SacramentRegistration />
        </div>
        
        <div className="space-y-6">
          <div className="p-6 bg-stone-900 text-white rounded-3xl">
            <h4 className="font-bold mb-2">Need a Certificate?</h4>
            <p className="text-stone-400 text-sm mb-4">If you already received a sacrament and need the legal record.</p>
            <a href="/records" className="text-primary font-bold hover:underline">Go to Records →</a>
          </div>
          
          <div className="p-6 border border-stone-200 rounded-3xl">
            <h4 className="font-bold mb-2">RCIA</h4>
            <p className="text-stone-500 text-sm">Are you an adult looking to join the Catholic Church? Registration for RCIA begins in August.</p>
          </div>
        </div>
      </div>
    </div>
  );
}