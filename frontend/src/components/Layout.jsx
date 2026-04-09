import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';
import { LayoutDashboard, PlusCircle, LogOut, Layers, Bell, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const Layout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);

    // Mock notifications for the bell button
    const notifications = [
        { id: 1, text: "Welcome to SubHub!", time: "Just now" },
        { id: 2, text: "Your profile is successfully set up.", time: "1 hour ago" },
        { id: 3, text: "Tip: Add your first subscription to get started.", time: "2 hours ago" }
    ];

    const handleBellClick = () => {
        setShowNotifications(!showNotifications);
    };

    return (
        <div className="flex h-screen bg-[#111317] font-sans text-white overflow-hidden selection:bg-blue-500/30">
            <div className="flex w-full h-full relative z-10">
                
                {/* Sidebar */}
                <aside className="w-64 bg-[#1a1d24] border-r border-white/5 flex flex-col shrink-0 shadow-[0_0_30px_rgba(0,0,0,0.5)] z-20">
                    <div className="h-[72px] flex items-center px-6 border-b border-white/5">
                        <Layers className="text-[#007bfc] mr-3 drop-shadow-md" size={24} strokeWidth={2.5} />
                        <span className="text-xl font-bold tracking-[0.1em] uppercase text-white drop-shadow-md">SubHub</span>
                    </div>
                    
                    <div className="p-4 flex-1 overflow-y-auto">
                        <p className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 mt-2">Menu</p>
                        <nav className="space-y-1.5">
                            <Link to="/" className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all font-medium text-sm group ${location.pathname === '/' ? 'bg-[#007bfc]/10 text-[#007bfc] border border-[#007bfc]/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                                <LayoutDashboard size={18} className={location.pathname === '/' ? 'text-[#007bfc]' : 'text-gray-500 group-hover:text-gray-300'} />
                                Dashboard
                            </Link>
                            <Link to="/add" className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all font-medium text-sm group ${location.pathname === '/add' ? 'bg-[#007bfc]/10 text-[#007bfc] border border-[#007bfc]/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                                <PlusCircle size={18} className={location.pathname === '/add' ? 'text-[#007bfc]' : 'text-gray-500 group-hover:text-gray-300'} />
                                Add Subscription
                            </Link>
                            <button onClick={() => { logout(); navigate('/login'); }} className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all font-medium text-sm group text-gray-400 hover:text-red-400 hover:bg-red-500/10`}>
                                <LogOut size={18} className="text-gray-500 group-hover:text-red-400" />
                                Logout
                            </button>
                        </nav>
                    </div>
                </aside>

                {/* Content Area */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                    {/* Top Navbar */}
                    <header className="h-[72px] bg-[#1a1d24] border-b border-white/5 flex items-center justify-between px-8 shrink-0 sticky top-0 shadow-sm z-10">
                        <div className="flex items-center text-gray-500 w-full max-w-md transition-colors relative">
                            <Search size={18} className="absolute left-3 pointer-events-none" />
                            <input 
                                type="text" 
                                placeholder="Search subscriptions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-[#111317] border border-transparent focus:border-[#007bfc]/30 focus:bg-[#111317] rounded-full pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 transition-all outline-none shadow-inner"
                            />
                        </div>
                        
                        <div className="flex items-center gap-5 relative">
                            <button onClick={handleBellClick} className="text-gray-400 hover:text-white transition-colors relative p-2 rounded-full hover:bg-white/5">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-[#007bfc] rounded-full border-2 border-[#1a1d24]"></span>
                            </button>
                            
                            {/* Notifications Dropdown */}
                            {showNotifications && (
                                <div className="absolute top-14 right-16 w-72 bg-[#20252e] border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] py-2 z-50">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-4 py-2 border-b border-white/5 mb-1">Notifications</h3>
                                    {notifications.map(notif => (
                                        <div key={notif.id} className="px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer">
                                            <p className="text-sm font-medium text-gray-200">{notif.text}</p>
                                            <p className="text-[10px] text-gray-500 mt-1">{notif.time}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="h-6 w-[1px] bg-white/10"></div>
                            
                            <div className="flex items-center gap-3 pl-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => toast("Profile settings coming soon!")}>
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-bold text-white leading-tight">{user?.name || 'User'}</p>
                                    <p className="text-[11px] text-gray-400 font-bold tracking-wider">MEMBER</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-[#20252e] text-[#007bfc] font-bold flex items-center justify-center text-sm border border-white/10 shadow-inner">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Page Content */}
                    <main className="flex-1 overflow-auto bg-[#111317]">
                        <div className="px-6 py-8 md:px-10 md:py-10 max-w-7xl mx-auto pb-24">
                            <Outlet context={{ searchQuery }} />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Layout;
