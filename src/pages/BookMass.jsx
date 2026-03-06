import MassIntentionForm from '../components/forms/MassIntentionForm';
import { Info } from 'lucide-react';

export default function BookMass() {
  return (
    <div className="min-h-screen bg-stone-50 py-16 px-6">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
        
        {/* Left Side: Information */}
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-4xl font-serif text-stone-900 leading-tight">
            The Sacrifice of <br/><span className="text-primary">The Holy Mass</span>
          </h1>
          <p className="text-stone-600">
            Offering a Mass for a loved one, whether living or deceased, is a powerful act of faith and a spiritual work of mercy.
          </p>
          
          <div className="p-6 bg-white rounded-2xl border border-stone-200 space-y-4">
            <h4 className="font-bold flex items-center gap-2">
              <Info className="text-primary" size={18} /> Guidelines
            </h4>
            <ul className="text-sm text-stone-500 space-y-3">
              <li>• Intentions should be booked at least 48 hours in advance.</li>
              <li>• Sunday Mass intentions fill up quickly; please plan ahead.</li>
              <li>• Stipends go directly towards the support of the clergy and parish missions.</li>
            </ul>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="lg:col-span-3">
          <MassIntentionForm />
        </div>

      </div>
    </div>
  );
}