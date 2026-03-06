import { Users, FileText, Calendar, Bell, Settings, FileEdit, } from 'lucide-react';
import { Link } from 'react-router-dom';
import PrayerModeration from '../components/admin/PrayerModeration';
export default function AdminDashboard() {
    const stats = [
        { label: 'New Baptisms', count: 12, icon: <Users className="text-blue-500" /> },
        { label: 'Wedding Enquiries', count: 5, icon: <FileText className="text-amber-500" /> },
        { label: 'Record Requests', count: 28, icon: <Calendar className="text-green-500" /> },
    ];

    return (
        <div className="max-w-7xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-serif mb-8">Parish Administration</h1>
            <Link
                to="/admin/content"
                className="flex items-center gap-2 bg-stone-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-stone-800 transition-all"
            >
                <FileEdit size={18} /> Edit Website Content
            </Link>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                {stats.map((s, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-stone-50 rounded-lg">{s.icon}</div>
                            <div>
                                <p className="text-sm text-stone-500 uppercase font-bold tracking-tighter">{s.label}</p>
                                <p className="text-2xl font-bold">{s.count}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity Table */}
            <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-stone-100 flex justify-between items-center">
                    <h3 className="font-bold">Recent Submissions</h3>
                    <button className="text-primary text-sm font-bold underline">View All</button>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-stone-50 text-stone-400 text-xs uppercase">
                        <tr>
                            <th className="p-4">Applicant</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Date Received</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        <tr>
                            <td className="p-4 font-medium">Michael & Sarah Smith</td>
                            <td className="p-4"><span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">Marriage</span></td>
                            <td className="p-4 text-sm text-stone-500">2 hours ago</td>
                            <td className="p-4"><span className="h-2 w-2 rounded-full bg-red-500 inline-block mr-2"></span>Urgent</td>
                            <td className="p-4 text-right"><button className="text-primary font-bold">Review</button></td>
                        </tr>
                        {/* More rows... */}
                    </tbody>
                </table>
            </div>


            <div className="grid lg:grid-cols-3 gap-8 mt-12">
                <div className="lg:col-span-2">
                    <h2 className="text-xl font-serif mb-6">Recent Prayer Intentions</h2>
                    <PrayerModeration />
                </div>

                <div className="space-y-6">
                    {/* Other Admin Tools like "Export Parishioner List" or "Mass Intentions" */}
                </div>
            </div>
        </div>
    );
}