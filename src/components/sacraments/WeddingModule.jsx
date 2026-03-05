import { Heart, Calendar, Info } from 'lucide-react';

export default function WeddingModule() {
  const steps = [
    { id: 1, title: "Initial Inquiry", desc: "Contact the parish at least 6 months prior." },
    { id: 2, title: "Marriage Prep", desc: "Complete the Pre-Cana program and FOCCUS." },
    { id: 3, title: "Liturgists", desc: "Meet with our music director and sacristan." }
  ];

  return (
    <section className="py-20 bg-stone-50 rounded-3xl overflow-hidden border border-stone-200">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
           <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80" 
            className="object-cover w-full h-full" 
            alt="Wedding at St. Jude" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
            <p className="text-white italic font-serif text-lg">"What God has joined, let no man put asunder."</p>
          </div>
        </div>
        
        <div>
          <h2 className="text-4xl mb-6">Holy Matrimony</h2>
          <p className="text-stone-600 mb-8 leading-relaxed">
            Congratulations on your engagement! We are honored to help you prepare for a lifetime of love and fidelity.
          </p>
          
          <div className="space-y-6">
            {steps.map(step => (
              <div key={step.id} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  {step.id}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">{step.title}</h4>
                  <p className="text-sm text-stone-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-10 w-full md:w-auto bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2">
            <Info size={18} /> Request Wedding Packet
          </button>
        </div>
      </div>
    </section>
  );
}