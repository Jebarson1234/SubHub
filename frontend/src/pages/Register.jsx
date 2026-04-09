import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Layers, User, Mail, Lock } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const success = await register(name, email, password);
        setSubmitting(false);
        if (success) navigate('/');
    };

    const renderStars = () => {
        const stars = [];
        for (let i = 0; i < 40; i++) {
            const top = Math.random() * 100 + '%';
            const left = Math.random() * 100 + '%';
            const size = Math.random() * 3 + 'px';
            const opacity = Math.random() * 0.8 + 0.2;
            const animationDelay = Math.random() * 3 + 's';
            
            stars.push(
                <div 
                    key={i} 
                    className="absolute bg-white rounded-full animate-pulse"
                    style={{
                        top, left, width: size, height: size, opacity,
                        boxShadow: '0 0 4px white',
                        animationDelay
                    }}
                ></div>
            );
        }
        return stars;
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 font-sans relative overflow-hidden bg-gradient-to-b from-[#7F38B9] via-[#6329A3] to-[#3B1270]">
            
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {renderStars()}
                {/* Simulated Mountains */}
                <div className="absolute bottom-0 w-[150%] h-[40%] bg-[#2d0a59] rounded-[100%] translate-y-1/2 -translate-x-1/4 filter blur-sm opacity-80"></div>
                <div className="absolute bottom-0 right-0 w-[120%] h-[30%] bg-[#1a0538] rounded-[100%] translate-y-1/2 translate-x-1/4 filter blur-sm"></div>
            </div>

            {/* Glassmorphism Card */}
            <div className="w-full max-w-[450px] bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-8 sm:p-10 flex flex-col items-center relative z-10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] selection:bg-purple-500/30">
                
                {/* Logo and Name */}
                <div className="flex flex-col items-center mb-6">
                    <Layers className="text-white mb-2 drop-shadow-md" size={32} strokeWidth={2.5} />
                    <h1 className="text-sm font-bold text-white tracking-[0.2em] uppercase drop-shadow-md">SubHub</h1>
                </div>

                <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-sm tracking-wide">Register</h2>

                <form onSubmit={handleSubmit} className="w-full space-y-5">
                    
                    {/* Full Name Input */}
                    <div className="relative">
                        <input 
                            type="text" 
                            required 
                            className="w-full bg-white/5 border border-white/30 focus:border-white rounded-full pl-6 pr-12 py-3.5 text-sm font-medium text-white placeholder-white/80 outline-none transition-all shadow-inner"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full Name"
                        />
                        <User size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/90 drop-shadow-sm" />
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                        <input 
                            type="email" 
                            required 
                            className="w-full bg-white/5 border border-white/30 focus:border-white rounded-full pl-6 pr-12 py-3.5 text-sm font-medium text-white placeholder-white/80 outline-none transition-all shadow-inner"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email Address"
                        />
                        <Mail size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/90 drop-shadow-sm" />
                    </div>
                    
                    {/* Password Input */}
                    <div className="relative">
                        <input 
                            type="password" 
                            required 
                            className="w-full bg-white/5 border border-white/30 focus:border-white rounded-full pl-6 pr-12 py-3.5 text-sm font-medium text-white placeholder-white/80 outline-none transition-all shadow-inner"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                        <Lock size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/90 drop-shadow-sm" />
                    </div>

                    <button type="submit" disabled={submitting} className="w-full bg-white hover:bg-gray-100 text-purple-900 font-bold py-3.5 rounded-full shadow-lg transition-all active:scale-95 disabled:opacity-80 mt-4 text-[13px] tracking-wide">
                        {submitting ? 'Creating account...' : 'Register'}
                    </button>
                    
                    <div className="text-center mt-6">
                        <p className="text-[12px] text-white/90 font-medium">
                            Already have an account? <Link to="/login" className="text-white font-extrabold hover:underline ml-1">Login</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
