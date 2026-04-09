import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Save } from 'lucide-react';

const EditSubscription = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({ name: '', price: '', billingCycle: 'monthly', nextBillingDate: '', status: 'active' });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const computeNextDate = (dateStr, cycle) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        const today = new Date();
        today.setHours(0,0,0,0);
        
        if (date >= today) return date.toISOString().split('T')[0];
        
        if (cycle === 'monthly') {
            date.setFullYear(today.getFullYear());
            date.setMonth(today.getMonth());
            if (date < today) {
                date.setMonth(today.getMonth() + 1);
            }
        } else {
            date.setFullYear(today.getFullYear());
            if (date < today) {
                date.setFullYear(today.getFullYear() + 1);
            }
        }
        return date.toISOString().split('T')[0];
    };

    useEffect(() => {
        const fetchSub = async () => {
            try {
                const { data } = await api.get('/subscriptions');
                const sub = data.find(s => s._id === id);
                if (sub) {
                    setFormData({ ...sub, nextBillingDate: new Date(sub.nextBillingDate).toISOString().split('T')[0] });
                } else {
                    toast.error("Not found"); navigate('/');
                }
            } catch (error) { toast.error('Failed to load'); navigate('/'); } finally { setLoading(false); }
        };
        fetchSub();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault(); setSubmitting(true);
        const finalNextDate = computeNextDate(formData.nextBillingDate, formData.billingCycle);
        try {
            await api.put(`/subscriptions/${id}`, { ...formData, nextBillingDate: finalNextDate });
            toast.success('Updated successfully'); navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update'); setSubmitting(false);
        }
    };

    if (loading) return <div className="text-gray-500 text-center py-20 font-bold">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto animate-slide-up text-white">
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-colors mb-4 rounded-full px-3 py-1 hover:bg-white/5 bg-[#1a1d24] border border-white/5">
                    <ArrowLeft size={16} /> Back
                </Link>
                <h1 className="text-3xl font-bold tracking-tight mb-2 text-gray-100">Edit Subscription</h1>
                <p className="text-gray-400 text-sm">Update the billing details for {formData.name}</p>
            </div>
            
            <div className="bg-[#1a1d24] rounded-2xl p-8 shadow-lg border border-white/5 relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Service Name</label>
                            <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full px-5 py-3.5 rounded-xl border border-transparent bg-[#20252e] focus:border-[#007bfc] transition-all outline-none text-white text-sm shadow-inner placeholder-gray-600" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Price (₹)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                <input type="number" step="0.01" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}
                                    className="w-full pl-8 pr-5 py-3.5 rounded-xl border border-transparent bg-[#20252e] focus:border-[#007bfc] transition-all outline-none text-white text-sm shadow-inner placeholder-gray-600" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Billing Cycle</label>
                            <select value={formData.billingCycle} onChange={(e) => setFormData({...formData, billingCycle: e.target.value})}
                                className="w-full px-5 py-3.5 rounded-xl border border-transparent bg-[#20252e] focus:border-[#007bfc] transition-all outline-none text-white text-sm shadow-inner appearance-none">
                                <option value="monthly">Monthly</option>
                                <option value="yearly">Yearly</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Date of Billing</label>
                            <input type="date" required value={formData.nextBillingDate} onChange={(e) => setFormData({...formData, nextBillingDate: e.target.value})}
                                className="w-full px-5 py-3.5 rounded-xl border border-transparent bg-[#20252e] focus:border-[#007bfc] transition-all outline-none text-gray-200 text-sm shadow-inner [color-scheme:dark]" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Status</label>
                            <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}
                                className="w-full px-5 py-3.5 rounded-xl border border-transparent bg-[#20252e] focus:border-[#007bfc] transition-all outline-none text-white text-sm shadow-inner appearance-none">
                                <option value="active">Active</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-8 mt-4">
                        <button type="submit" disabled={submitting} className="flex-1 bg-[#007bfc] hover:bg-[#008cff] text-white font-bold py-4 rounded-full shadow-[0_8px_20px_-6px_rgba(0,123,252,0.5)] transition-all active:scale-95 disabled:opacity-80 text-[13px] tracking-wide flex items-center justify-center gap-2">
                            <Save size={18} /> {submitting ? 'Updating...' : 'Save Changes'}
                        </button>
                        <button type="button" onClick={() => navigate('/')} className="px-8 py-4 rounded-full font-bold text-white bg-[#282d38] hover:bg-[#323846] transition-colors text-[13px] border border-white/5">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditSubscription;
