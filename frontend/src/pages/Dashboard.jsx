import { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { CreditCard, Calendar, Edit2, Trash2, PlusCircle, AlertCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Grab the search query from Layout
    const { searchQuery } = useOutletContext() || { searchQuery: '' };

    useEffect(() => {
        fetchSubscriptions();
        const query = new URLSearchParams(window.location.search);
        if (query.get("success")) toast.success("Payment mockup successful!");
        if (query.get("canceled")) toast.error("Payment mockup canceled.");
        if (query.get("success") || query.get("canceled")) window.history.replaceState(null, '', window.location.pathname);
    }, []);

    const fetchSubscriptions = async () => {
        try {
            const { data } = await api.get('/subscriptions');
            setSubscriptions(data);
        } catch (error) {
            toast.error('Failed to load subscriptions');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to completely remove this subscription?')) return;
        try {
            await api.delete(`/subscriptions/${id}`);
            setSubscriptions(subs => subs.filter(s => s._id !== id));
            toast.success('Subscription deleted successfully');
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    const handlePayMock = async (sub) => {
        try {
            toast.loading("Securing checkout...", { id: "checkout" });
            const { data } = await api.post('/stripe/create-checkout-session', { name: sub.name, price: sub.price });
            if (data.url) window.location.href = data.url;
        } catch (err) {
            toast.error("Checkout failed.", { id: "checkout" });
        }
    };

    const isDueSoon = (date) => {
        const diffDays = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
        return diffDays >= 0 && diffDays <= 7;
    };

    if (loading) return <div className="animate-pulse flex gap-4 text-gray-500 font-medium">Loading your dashboard...</div>;

    const totalMonthly = subscriptions.filter(s => s.status === 'active')
        .reduce((sum, s) => sum + (s.billingCycle === 'yearly' ? s.price / 12 : s.price), 0);
    const upcomingSubs = subscriptions.filter(s => s.status === 'active' && isDueSoon(s.nextBillingDate))
        .sort((a, b) => new Date(a.nextBillingDate) - new Date(b.nextBillingDate));

    // Filter based on search query
    const filteredSubs = subscriptions.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="animate-slide-up text-white">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Dashboard</h1>
                    <p className="text-gray-400 text-sm">Welcome back, track your expenses.</p>
                </div>
                <Link to="/add" className="bg-[#007bfc] hover:bg-[#008cff] text-white px-5 py-2.5 rounded-full flex items-center gap-2 font-bold transition-all shadow-[0_0_15px_rgba(0,123,252,0.3)] active:scale-95 text-sm">
                    <PlusCircle size={18} /> Add New
                </Link>
            </div>

            {/* Total Cost Highlight Card */}
            <div className="bg-[#1a1d24] rounded-2xl p-8 border border-white/5 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
                <div className="flex items-center gap-5">
                    <div className="p-4 bg-[#20252e] rounded-full shadow-inner border border-white/5">
                        <CreditCard size={28} className="text-[#007bfc]" strokeWidth={2} />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-1">Monthly Run Rate</p>
                        <p className="text-4xl font-black tracking-tight text-white">₹{totalMonthly.toFixed(2)}</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
                        <CheckCircle2 size={16} className="text-green-500" />
                        <span>{subscriptions.filter(s => s.status === 'active').length} Active Subscriptions</span>
                    </div>
                    {upcomingSubs.length > 0 && (
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
                            <AlertCircle size={16} className="text-amber-500" />
                            <span>{upcomingSubs.length} payments due soon</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Upcoming Payments List */}
            {upcomingSubs.length > 0 && !searchQuery && (
                <div className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                        <Calendar size={16} className="text-amber-500" />
                        Due Next 7 Days
                    </h2>
                    <div className="bg-[#1a1d24] rounded-2xl border border-white/5 shadow-lg overflow-hidden">
                        {upcomingSubs.map((sub, idx) => (
                            <div key={sub._id} className={`p-4 sm:px-6 flex items-center justify-between hover:bg-white/5 transition-colors ${idx !== upcomingSubs.length - 1 ? 'border-b border-white/5' : ''}`}>
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 rounded-full h-8 bg-amber-500 shadow-[0_0_8px_#f59e0b]"></div>
                                    <div>
                                        <p className="font-bold text-gray-200">{sub.name}</p>
                                        <p className="text-xs text-gray-500">Billing Date: {new Date(sub.nextBillingDate).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="font-bold text-lg text-white">₹{sub.price.toFixed(2)}</span>
                                    <button onClick={() => handlePayMock(sub)} className="text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-full transition-all flex items-center gap-1.5 shadow-md active:scale-95">
                                        Pay <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* All Subscriptions Grid */}
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                {searchQuery ? `Search Results for "${searchQuery}"` : "Your Subscriptions"}
            </h2>
            
            {filteredSubs.length === 0 ? (
                <div className="text-center py-20 bg-[#1a1d24] rounded-2xl border border-white/5 border-dashed border-2">
                    <div className="text-gray-600 mb-4 flex justify-center"><PlusCircle size={48} strokeWidth={1} /></div>
                    <h3 className="text-xl font-bold text-gray-300 mb-2">No subscriptions found</h3>
                    <p className="text-gray-500 mb-6 text-sm max-w-sm mx-auto font-medium">Add a service to track your costs in rupees.</p>
                    <Link to="/add" className="inline-flex rounded-full items-center gap-2 bg-[#20252e] text-white border border-white/10 px-6 py-3 font-bold hover:bg-[#282f3a] transition-colors shadow-md">
                        Add Custom Service
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSubs.map(sub => {
                        const isDue = isDueSoon(sub.nextBillingDate) && sub.status === 'active';
                        return (
                            <div key={sub._id} className="bg-[#1a1d24] rounded-2xl p-6 shadow-lg border border-white/5 hover:bg-[#1e222a] transition-all group flex flex-col h-full relative cursor-default">
                                {isDue && (
                                    <span className="absolute -top-3 -right-2 bg-amber-500 text-white border border-amber-400 text-[10px] font-black px-3 py-1 rounded-full z-10 shadow-[0_0_10px_#f59e0b] animate-pulse">
                                        DUE
                                    </span>
                                )}
                                
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[#20252e] border border-white/5 flex flex-col justify-center items-center text-lg font-black text-[#007bfc] shadow-inner">
                                            {sub.name.charAt(0).toUpperCase()}
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-200 line-clamp-1">{sub.name}</h3>
                                    </div>
                                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-widest border ${sub.status === 'active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-white/5 text-gray-500 border-white/5'}`}>
                                        {sub.status}
                                    </span>
                                </div>
                                <div className="mb-6 flex-1">
                                    <div className="flex items-baseline gap-1">
                                        <p className="text-3xl font-black text-white tracking-tight">₹{sub.price.toFixed(2)}</p>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">/{sub.billingCycle === 'monthly' ? 'mo' : 'yr'}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-3 font-medium">
                                        <Calendar size={13} className="text-gray-500" />
                                        <span>Billing Date: <span className="text-gray-300">{new Date(sub.nextBillingDate).toLocaleDateString()}</span></span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center pt-5 border-t border-white/5 mt-auto">
                                    <div className="flex gap-1.5">
                                        <Link to={`/edit/${sub._id}`} className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition-colors" title="Edit">
                                            <Edit2 size={16} />
                                        </Link>
                                        <button onClick={() => handleDelete(sub._id)} className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <button onClick={() => handlePayMock(sub)} className="text-[11px] font-bold uppercase tracking-wider text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2 rounded-full transition-colors border border-white/5">
                                        Mock Pay
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
