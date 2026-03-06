import { useState } from 'react';
import { Clock, BookOpen, Megaphone, Save, Plus, Trash2, FileText, Music, Link as LinkIcon } from 'lucide-react';

export default function AdminContent() {
    const [activeTab, setActiveTab] = useState('mass');

    return (
        <div className="max-w-6xl mx-auto py-12 px-6">
            <div className="mb-10">
                <h1 className="text-3xl font-serif font-bold text-stone-900">Content Management</h1>
                <p className="text-stone-500">Update the parish schedule and spiritual resources.</p>
            </div>

            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                <TabBtn active={activeTab === 'mass'} onClick={() => setActiveTab('mass')} icon={<Clock size={18} />} label="Mass Times" />
                <TabBtn active={activeTab === 'homilies'} onClick={() => setActiveTab('homilies')} icon={<BookOpen size={18} />} label="Homilies" />
                <TabBtn active={activeTab === 'news'} onClick={() => setActiveTab('news')} icon={<Megaphone size={18} />} label="Announcements" />
            </div>

            <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
                {activeTab === 'mass' && <MassScheduleEditor />}
                {activeTab === 'homilies' && <HomilyEditor />}
            </div>
        </div>
    );
}

function TabBtn({ active, onClick, icon, label }) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all whitespace-nowrap ${active ? 'bg-primary text-white shadow-lg' : 'bg-white text-stone-500 border border-stone-100'
                }`}
        >
            {icon} {label}
        </button>
    );
}

function MassScheduleEditor() {
    const [schedule, setSchedule] = useState([
        { day: 'Sunday', times: ['6:30 AM', '9:00 AM', '6:00 PM'] },
        { day: 'Weekday', times: ['6:30 AM'] }
    ]);

    const updateDay = (id, newDay) => {
        setSchedule(schedule.map(item =>
            item.id === id ? { ...item, day: newDay } : item
        ));
    };

    const updateTimes = (id, timesString) => {
        const timesArray = timesString.split(',').map(t => t.trim());
        setSchedule(schedule.map(item =>
            item.id === id ? { ...item, times: timesArray } : item
        ));
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Liturgy Schedule</h3>
                <button className="text-primary flex items-center gap-1 font-bold text-sm">
                    <Plus size={16} /> Add Day
                </button>
            </div>

            {schedule.map((item) => (
                <div key={item.id} className="p-4 bg-stone-50 rounded-2xl flex flex-col md:flex-row gap-4 items-end">
                    <div className="w-full md:flex-1">
                        <label className="text-[10px] uppercase font-bold text-stone-400">Day/Category</label>
                        <input
                            type="text"
                            value={item.day}
                            onChange={(e) => updateDay(item.id, e.target.value)}
                            className="w-full bg-white border border-stone-200 p-2 rounded-lg outline-none focus:ring-1 ring-primary"
                        />
                    </div>
                    <div className="w-full md:flex-[2]">
                        <label className="text-[10px] uppercase font-bold text-stone-400">Times (comma separated)</label>
                        <input
                            type="text"
                            value={item.times.join(', ')}
                            onChange={(e) => updateTimes(item.id, e.target.value)}
                            className="w-full bg-white border border-stone-200 p-2 rounded-lg outline-none focus:ring-1 ring-primary"
                        />
                    </div>
                </div>
            ))}

            <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 mt-4">
                <Save size={18} /> Save Schedule
            </button>
        </div>
    );
}

function HomilyEditor() {
    const [homilies, setHomilies] = useState([
        {
            id: 1,
            title: 'The Power of the Rosary',
            date: '2026-03-01',
            excerpt: 'Exploring the depth of our patronal devotion...',
            content: 'Full text here...',
            type: 'PDF'
        }
    ]);

    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold">Homily Archive</h3>
                    <p className="text-sm text-stone-500">Publish reflections and Sunday messages.</p>
                </div>
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="bg-primary text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all"
                    >
                        <Plus size={18} /> New Homily
                    </button>
                )}
            </div>

            {isEditing ? (
                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 animate-in fade-in slide-in-from-top-4">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-stone-400">Homily Title</label>
                            <input type="text" placeholder="e.g. 3rd Sunday of Lent" className="w-full p-3 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-stone-400">Date</label>
                            <input type="date" className="w-full p-3 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                    </div>

                    <div className="space-y-2 mb-6">
                        <label className="text-xs font-bold uppercase text-stone-400">Reflection Summary</label>
                        <textarea rows="3" className="w-full p-3 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-primary" placeholder="A short blurb for the homepage..."></textarea>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                        <button className="flex items-center justify-center gap-2 p-3 bg-white border border-stone-200 rounded-xl text-sm font-medium hover:bg-stone-100">
                            <FileText size={16} className="text-blue-500" /> Attach PDF
                        </button>
                        <button className="flex items-center justify-center gap-2 p-3 bg-white border border-stone-200 rounded-xl text-sm font-medium hover:bg-stone-100">
                            <Music size={16} className="text-purple-500" /> Audio Link
                        </button>
                        <button className="flex items-center justify-center gap-2 p-3 bg-white border border-stone-200 rounded-xl text-sm font-medium hover:bg-stone-100">
                            <LinkIcon size={16} className="text-green-500" /> Youtube URL
                        </button>
                    </div>

                    <div className="flex gap-3">
                        <button className="flex-1 bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                            <Save size={18} /> Publish to Website
                        </button>
                        <button onClick={() => setIsEditing(false)} className="px-6 py-3 border border-stone-200 rounded-xl font-bold text-stone-500 hover:bg-white">
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid gap-4">
                    {homilies.map((h) => (
                        <div key={h.id} className="flex justify-between items-center p-4 bg-white border border-stone-100 rounded-2xl group">
                            <div className="flex items-center gap-4">
                                <div className="bg-stone-50 p-3 rounded-lg text-primary font-bold text-center leading-none">
                                    <span className="block text-xs uppercase">{h.date.split('-')[1]}</span>
                                    <span className="text-lg">{h.date.split('-')[2]}</span>
                                </div>
                                <div>
                                    <h4 className="font-bold">{h.title}</h4>
                                    <p className="text-xs text-stone-400">{h.type} Available</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 hover:bg-stone-50 rounded-lg text-stone-400 hover:text-primary"><Plus size={18} /></button>
                                <button className="p-2 hover:bg-red-50 rounded-lg text-stone-400 hover:text-red-500"><Trash2 size={18} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}