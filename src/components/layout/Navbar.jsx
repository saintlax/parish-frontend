import { Link, useLocation } from 'react-router-dom';
import { Church, Menu, Heart, UserCircle, LogOut, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { useContext, useState } from 'react';

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Helper to determine active link state
    const isActive = (path) => location.pathname === path 
        ? 'text-primary' 
        : 'text-stone-600 hover:text-primary';

    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-100">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                
                {/* Logo & Brand */}
                <Link to="/" className="flex items-center gap-3 group shrink-0">
                    <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
                        <Church className="text-primary group-hover:scale-110 transition-transform" size={26} />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif text-lg font-bold leading-tight text-stone-900">
                            Queen of the Holy Rosary
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">
                            Ugwuagor
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden xl:flex items-center gap-8 font-medium">
                    <div className="flex items-center gap-6 border-r border-stone-200 pr-8">
                        <Link to="/" className={`${isActive('/')} transition-colors`}>Home</Link>
                        <Link to="/schedule" className={`${isActive('/schedule')} transition-colors`}>Mass</Link>
                        <Link to="/homilies" className={`${isActive('/homilies')} transition-colors`}>Homilies</Link>
                        <Link to="/records" className={`${isActive('/records')} transition-colors`}>Records</Link>
                        <Link to="/register" className={`${isActive('/register')} transition-colors`}>Sacraments</Link>
                    </div>

                    {/* Auth Section */}
                    <div className="flex items-center gap-5">
                        {user ? (
                            <div className="flex items-center gap-4">
                                {/* Admin Specific Link */}
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-full text-sm font-bold hover:bg-red-100 transition-colors">
                                        <LayoutDashboard size={16} /> Admin
                                    </Link>
                                )}

                                {/* Parishioner/User Profile */}
                                <Link to="/dashboard" className="flex items-center gap-2 group">
                                    <div className="text-right hidden lg:block">
                                        <p className="text-xs text-stone-400 font-bold uppercase tracking-tighter">My Journey</p>
                                        <p className="text-sm font-bold text-stone-900">{user.fullName}</p>
                                    </div>
                                    <UserCircle size={32} className="text-stone-400 group-hover:text-primary transition-colors" />
                                </Link>

                                <button onClick={logout} className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all" title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="text-stone-600 font-bold hover:text-primary transition-colors">
                                Sign In
                            </Link>
                        )}

                        {/* Universal Donation Button */}
                        <button className="bg-primary text-white px-6 py-2.5 rounded-full flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 font-bold text-sm">
                            <Heart size={16} fill="currentColor" /> Give
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className="xl:hidden p-2 text-stone-600"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <Menu size={28} />
                </button>
            </div>
        </nav>
    );
}