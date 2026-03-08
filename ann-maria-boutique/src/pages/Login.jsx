import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            console.log("LOGIN RESPONSE DATA:", data);

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('adminEmail', data.email);
                localStorage.setItem('role', data.role);

                console.log("SAVED ROLE TO LOCAL STORAGE:", data.role);

                if (data.role === 'admin') {
                    console.log("NAVIGATING TO ADMIN DASHBOARD");
                    navigate('/admin-dashboard');
                } else {
                    console.log("NAVIGATING TO HOME PAGE (NOT ADMIN)");
                    navigate('/');
                }
            } else {
                setError('username and password is invalid');
            }
        } catch (err) {
            setError('Server error, please try again.');
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white p-8 sm:p-10 shadow-2xl rounded-2xl border border-gray-100"
            >
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-serif text-brand-dark font-bold mb-2">Welcome Back</h2>
                    <p className="text-gray-500 text-sm">Sign in to your Ann Maria Admin account</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-lg text-center border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors outline-none"
                            placeholder="admin@annmaria.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors outline-none"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 px-4 bg-brand-dark text-white rounded-lg hover:bg-black transition-colors duration-300 font-medium tracking-wide"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-brand-dark font-semibold hover:underline">
                            Sign up here
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
