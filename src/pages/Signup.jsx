import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { UserPlus } from 'lucide-react';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await api.post('/auth/signup', { username, email, password });
            setSuccess('Account created successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            if (err.response?.data) {
                const d = err.response.data;
                if (typeof d === 'object') {
                    // If validaton errors map
                    const errs = Object.values(d).join(', ');
                    setError(errs || err.response.data.error || 'Failed to register');
                } else {
                    setError(d);
                }
            } else {
                setError('Failed to register');
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[70vh]">
            <div className="bg-surface p-8 rounded-xl shadow-lg w-full max-w-md border border-slate-700">
                <div className="flex justify-center mb-6">
                    <div className="bg-secondary/20 p-3 rounded-full">
                        <UserPlus className="h-8 w-8 text-secondary" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-center mb-6 text-white">Create Account</h2>
                {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-md mb-4 text-sm">{error}</div>}
                {success && <div className="bg-green-500/10 border border-green-500/50 text-green-500 p-3 rounded-md mb-4 text-sm">{success}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-1">Username</label>
                        <input
                            type="text"
                            className="w-full bg-background border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full bg-background border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full bg-background border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-secondary hover:bg-purple-600 text-white font-medium py-2 rounded-md transition-colors"
                    >
                        Sign Up
                    </button>
                </form>
                <p className="mt-6 text-center text-sm text-textMuted">
                    Already have an account?{' '}
                    <Link to="/login" className="text-secondary hover:text-purple-400 font-medium">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
