import { CheckCircle, Clock, Calendar, MessageSquare } from 'lucide-react';

const myRegistrations = [
  { 
    id: 1, 
    type: 'Holy Matrimony', 
    status: 'Interview Scheduled', 
    date: 'Oct 12, 2026',
    step: 2, 
    totalSteps: 4,
    coordinator: 'Fr. Benedict'
  },
  { 
    id: 2, 
    type: 'Baptism', 
    status: 'Pending Documents', 
    date: 'TBD',
    step: 1, 
    totalSteps: 3,
    coordinator: 'Sarah Jenkins'
  }
];

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-6">
      <header className="mb-12">
        <h1 className="text-4xl font-serif mb-2">Welcome back, John</h1>
        <p className="text-stone-500">Manage your sacramental journey and parish involvements.</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Active Registrations List */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Clock className="text-primary" size={20} /> My Registrations
          </h3>
          
          {myRegistrations.map(reg => (
            <div key={reg.id} className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {reg.type}
                  </span>
                  <h4 className="text-xl font-bold mt-2">{reg.status}</h4>
                </div>
                <button className="text-stone-400 hover:text-primary transition-colors">
                  <MessageSquare size={20} />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs font-bold text-stone-400 uppercase">
                  <span>Progress</span>
                  <span>Step {reg.step} of {reg.totalSteps}</span>
                </div>
                <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${(reg.step / reg.totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-stone-500 border-t border-stone-50 pt-4">
                <div className="flex items-center gap-2">
                  <Calendar size={16} /> {reg.date}
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} /> {reg.coordinator}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar: Next Steps */}
        <div className="space-y-6">
          <div className="bg-primary text-white p-8 rounded-3xl shadow-xl">
            <h4 className="text-xl font-serif mb-4">Upcoming Meeting</h4>
            <p className="text-primary-100 text-sm mb-6">Marriage Prep Session #1 with Fr. Benedict</p>
            <div className="bg-white/10 p-4 rounded-xl mb-6">
              <p className="text-xs uppercase font-bold tracking-widest opacity-60">When</p>
              <p className="font-bold">This Thursday, 6:30 PM</p>
            </div>
            <button className="w-full bg-white text-primary py-3 rounded-xl font-bold text-sm">
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}