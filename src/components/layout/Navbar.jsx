import { Link, useLocation } from 'react-router-dom';
import { Church, Menu, Heart, UserCircle } from 'lucide-react';
export default function Navbar() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'text-primary' : 'text-stone-600';

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    {/* <Church className="text-primary group-hover:rotate-12 transition-transform" size={28} /> */}

                    <Church className="text-primary group-hover:rotate-12 transition-transform" size={28} />
                    <span className="font-serif text-xl font-bold tracking-tight text-stone-900">Queen of the Holy Rosary, Ugwuagor</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 font-medium">
                    <Link to="/" className={`${isActive('/')} hover:text-primary`}>Home</Link>
                    <Link to="/schedule" className={`${isActive('/schedule')} hover:text-primary`}>Mass Times</Link>
                    <Link to="/homilies" className={`${isActive('/homilies')} hover:text-primary`}>Homilies</Link>
                    <Link to="/records" className={`${isActive('/records')} hover:text-primary`}>Records</Link>
                    <Link to="/register" className={`${isActive('/records')} hover:text-primary`}>Sacraments</Link>
                    <Link to="/dashboard" className="flex items-center gap-2 text-stone-600 hover:text-primary transition-colors">
                        <UserCircle size={24} />
                        <span className="hidden lg:inline font-bold">My Journey</span>
                    </Link>
                    <button className="bg-primary text-white px-5 py-2 rounded-full flex items-center gap-2 hover:bg-amber-700 transition-colors">
                        <Heart size={16} fill="currentColor" /> Give
                    </button>
                </div>
            </div>
        </nav>
    );
}