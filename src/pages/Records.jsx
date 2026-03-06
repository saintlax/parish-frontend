import RecordRequestForm from '../components/forms/RecordRequestForm';
import { FileSearch, Clock, ShieldCheck, Mail } from 'lucide-react';

export default function Records() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header Section */}
      <header className="bg-white border-b border-stone-200 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FileSearch className="mx-auto text-primary mb-6" size={48} />
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Sacramental Records</h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Request official certificates for Baptism, First Holy Communion, Confirmation, or Holy Matrimony.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto py-16 px-6 grid lg:grid-cols-3 gap-12">
        {/* Main Form Column */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl mb-6">Request Form</h2>
            <RecordRequestForm />
          </section>
        </div>

        {/* Sidebar Info Column */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <Clock className="text-primary" size={20} /> Processing Time
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Standard requests take <strong>5-7 business days</strong>. If you need a "Recent" certificate for a wedding elsewhere, please note that in the reason field.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <ShieldCheck className="text-primary" size={20} /> Identity Verification
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              To protect privacy, records can only be released to the individual named, a parent of a minor, or another parish office.
            </p>
          </div>

          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20">
            <h3 className="text-primary font-bold flex items-center gap-2 mb-4">
              <Mail size={20} /> Need Help?
            </h3>
            <p className="text-sm text-stone-700 mb-4">
              Having trouble finding a date? Contact our Parish Secretary.
            </p>
            <p className="font-bold text-primary">office@queenoftheholyrosary.org</p>
            <p className="text-xs text-stone-400 mt-1">Mon-Fri, 9:00 AM - 4:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}