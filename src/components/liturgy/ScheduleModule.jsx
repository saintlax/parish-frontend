const schedule = {
    mass: [
      { day: 'Saturday', time: '5:00 PM', note: 'Vigil' },
      { day: 'Sunday', time: '8:00 AM', note: 'High Mass' },
      { day: 'Sunday', time: '05:00 PM', note: 'Evening Mass' },
    ],
    confession: [
      { day: 'Saturday', time: '3:30 PM - 4:30 PM' },
      { day: 'Weekdays', time: 'Before 8:00 AM Mass' }
    ]
  };
  
  export default function ScheduleModule() {
    return (
      <section className="py-16 bg-white rounded-3xl shadow-sm border border-stone-100">
        <div className="grid md:grid-cols-2 gap-12 px-8">
          <div>
            <h2 className="mb-6">Mass Times</h2>
            {schedule.mass.map((m, i) => (
              <div key={i} className="flex justify-between py-3 border-b border-stone-100">
                <span className="font-bold">{m.day}</span>
                <span>{m.time} <span className="text-stone-400 text-sm ml-2">{m.note}</span></span>
              </div>
            ))}
          </div>
          <div>
            <h2 className="mb-6 italic">Sacrament of Reconciliation</h2>
            {schedule.confession.map((c, i) => (
              <div key={i} className="flex justify-between py-3 border-b border-stone-100">
                <span className="font-bold">{c.day}</span>
                <span className="text-primary font-medium">{c.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }