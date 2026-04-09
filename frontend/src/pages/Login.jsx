import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { User, Lock } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const success = await login(email, password);
        setSubmitting(false);
        if (success) navigate('/');
    };

    return (
        <div className="min-h-screen bg-[#111317] flex items-center justify-center p-4 md:p-8 font-sans text-white relative selection:bg-[#007bfc]/30">
            {/* Subtle dark radial background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#2a303d]/30 via-transparent to-transparent pointer-events-none"></div>

            <div className="w-full max-w-[480px] bg-[#1a1d24]/95 backdrop-blur-xl rounded-[1.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] p-8 sm:p-12 flex flex-col relative z-10 border border-white/5">
                
                {/* Header Logo */}
                <div className="flex justify-center mb-10 w-full">
                    <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#007bfc]"></div>
                        <span className="font-bold tracking-wide text-sm text-gray-200 uppercase">SubHub App</span>
                    </div>
                </div>

                <div className="text-center w-full mb-10">
                    <h2 className="text-3xl font-bold tracking-tight mb-3 text-white">Welcome Back<span className="text-[#007bfc]">.</span></h2>
                    <p className="text-gray-400 text-[13px] font-medium">Please enter your details to sign in.</p>
                </div>

                <form onSubmit={handleSubmit} className="w-full space-y-5">
                    {/* Username/Email */}
                    <div className="relative group">
                        <label className="block text-xs font-semibold text-gray-400 mb-2 ml-1">Email / Username</label>
                        <input 
                            type="email" 
                            required 
                            className="w-full bg-[#20252e] border border-transparent focus:border-[#007bfc] rounded-xl pl-5 pr-12 py-3.5 text-sm text-white placeholder-gray-500 outline-none transition-all shadow-inner"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="michal.musialik@example.com"
                        />
                        <User size={18} className="absolute right-5 bottom-[14px] text-gray-500 group-focus-within:text-[#007bfc] transition-colors" />
                    </div>
                    
                    {/* Password */}
                    <div className="relative group hover:border-transparent">
                        <label className="block text-xs font-semibold text-gray-400 mb-2 ml-1">Password</label>
                        <input 
                            type="password" 
                            required 
                            className="w-full bg-[#20252e] border border-[#007bfc] focus:border-[#3b9eff] rounded-xl pl-5 pr-12 py-3.5 text-sm text-white placeholder-gray-500 outline-none transition-all shadow-[0_0_0_1px_rgba(0,123,252,0.3)]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                        <Lock size={18} className="absolute right-5 bottom-[14px] text-gray-500 group-focus-within:text-[#3b9eff] transition-colors" />
                    </div>

                    {/* Meta actions */}
                    <div className="flex justify-between items-center px-1 pt-1 pb-4 text-[12px] text-gray-400 font-medium tracking-wide">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input 
                                type="checkbox" 
                                className="rounded-[4px] bg-[#20252e] border-gray-600 text-[#007bfc] focus:ring-0 w-3.5 h-3.5 transition-colors cursor-pointer" 
                            />
                            <span className="group-hover:text-gray-200 transition-colors">Remember me</span>
                        </label>
                        <span className="cursor-pointer hover:text-white transition-colors">Forgot password?</span>
                    </div>

                    <button type="submit" disabled={submitting} className="w-full bg-[#007bfc] hover:bg-[#008cff] text-white font-semibold py-4 rounded-full shadow-[0_8px_20px_-6px_rgba(0,123,252,0.5)] transition-all active:scale-95 disabled:opacity-50 text-[13px] tracking-wide mt-2">
                        {submitting ? 'Authenticating...' : 'Log in'}
                    </button>
                    
                    <div className="text-center mt-6 pt-4 border-t border-white/5">
                        <p className="text-[12px] text-gray-400 font-medium tracking-wide">
                            Don't have an account? <Link to="/register" className="text-[#007bfc] font-semibold hover:text-blue-400 transition-colors ml-1">Register</Link>
                        </p>
                    </div>
                </form>
                

            </div>
        </div>
    );
};

export default Login;
