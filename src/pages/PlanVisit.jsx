export default function PlanVisit() {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6">
        <h1 className="text-5xl font-serif text-center mb-12">We Can't Wait to Meet You</h1>
        <div className="grid gap-12">
          <div className="bg-primary/5 p-8 rounded-2xl border-l-4 border-primary">
            <h3 className="text-primary font-bold mb-2 uppercase text-xs tracking-widest">Where do I go?</h3>
            <p>Parking is available in the North Lot. Enter through the main Oak Doors.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-white rounded-xl border border-stone-200">
              <h4 className="font-bold mb-2">Children</h4>
              <p className="text-sm text-stone-600">Childcare is available for the 11:00 AM Mass in the Parish Hall.</p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-stone-200">
              <h4 className="font-bold mb-2">Attire</h4>
              <p className="text-sm text-stone-600">Come as you are! You'll see everything from suits to jeans.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }