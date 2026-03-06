export default function MassCalendar() {
    const bookings = [
      { date: 'Oct 24', time: '6:30 AM', name: 'Ngozi Okeke', type: 'Thanksgiving' },
      { date: 'Oct 24', time: '6:30 AM', name: 'Late Chief Eze', type: 'Memorial' }
    ];
  
    return (
      <div className="bg-white p-6 rounded-3xl border border-stone-200">
        <h3 className="font-bold mb-6">Upcoming Mass Intentions</h3>
        <div className="space-y-4">
          {bookings.map((b, i) => (
            <div key={i} className="flex justify-between items-center p-3 hover:bg-stone-50 rounded-xl border-l-4 border-primary">
              <div>
                <p className="font-bold text-sm">{b.name}</p>
                <p className="text-xs text-stone-500">{b.time} • {b.type}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-stone-400">{b.date}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-6 py-2 border border-primary text-primary rounded-xl text-sm font-bold">
          Print Today's Intentions
        </button>
      </div>
    );
  }