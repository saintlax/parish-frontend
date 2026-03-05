import MassCard from '../components/liturgy/MassCard';

const mockSchedule = [
  { id: 1, time: "5:30 PM", type: "Vigil Mass", priest: "Fr. Benedict", isLive: false },
  { id: 2, time: "9:00 AM", type: "Family Mass", priest: "Fr. Lawrence", isLive: true },
  { id: 3, time: "11:00 AM", type: "Solemn High Mass", priest: "Fr. Benedict", isLive: false }
];

export default function MassSchedule() {
  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <header className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Liturgy Schedule</h2>
        <p className="text-stone-500">Come and worship with us. All are welcome.</p>
      </header>
      <div className="grid md:grid-cols-2 gap-8">
        {mockSchedule.map(mass => (
          <MassCard key={mass.id} {...mass} />
        ))}
      </div>
    </div>
  );
}