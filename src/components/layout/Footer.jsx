export default function Footer() {
    return (
      <footer className="bg-stone-900 text-stone-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-white font-serif text-lg font-bold">Queen of the Holy Rosary Ugwuagor</h4>
            <p className="text-sm mt-2">© 2026 Catholic Diocese of Enugu. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-sm uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-amber-500">Privacy</a>
            <a href="#" className="hover:text-amber-500">Bulletins</a>
            <a href="#" className="hover:text-amber-500">Contact</a>
          </div>
        </div>
      </footer>
    );
  }