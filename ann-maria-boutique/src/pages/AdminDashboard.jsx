import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area
} from 'recharts';
import {
    LayoutDashboard, ShoppingBag, Users, Settings, LogOut,
    TrendingUp, CreditCard, DollarSign
} from 'lucide-react';

const data = [
    { name: 'Jan', sales: 4000, orders: 240 },
    { name: 'Feb', sales: 3000, orders: 139 },
    { name: 'Mar', sales: 2000, orders: 980 },
    { name: 'Apr', sales: 2780, orders: 390 },
    { name: 'May', sales: 1890, orders: 480 },
    { name: 'Jun', sales: 2390, orders: 380 },
];

const AdminDashboard = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('adminEmail');
        navigate('/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', active: true },
        { icon: ShoppingBag, label: 'Products', active: false },
        { icon: Users, label: 'Customers', active: false },
        { icon: CreditCard, label: 'Transactions', active: false },
        { icon: Settings, label: 'Settings', active: false },
    ];

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
            {/* Sidebar - Fixed */}
            <aside className="w-64 bg-brand-dark text-white flex flex-col fixed h-full shadow-2xl z-20">
                <div className="p-6 border-b border-gray-800">
                    <h1 className="font-serif text-2xl font-bold tracking-wide text-brand-gold">
                        ANN MARIA
                    </h1>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 mt-1">Admin Panel</p>
                </div>

                <nav className="flex-1 py-6 px-4 space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.label}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${item.active
                                    ? 'bg-brand-primary text-white shadow-md'
                                    : 'text-gray-300 hover:bg-gray-800 hover:text-brand-gold'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 ml-64 overflow-y-auto w-full">
                <div className="p-8">
                    <header className="mb-8 flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-serif text-brand-dark font-bold">Dashboard Overview</h2>
                            <p className="text-gray-500 mt-1">Welcome back, Admin</p>
                        </div>
                    </header>

                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {[
                            { title: 'Total Revenue', value: '₹ 1,24,500', icon: DollarSign, change: '+12.5%' },
                            { title: 'Total Orders', value: '840', icon: ShoppingBag, change: '+5.2%' },
                            { title: 'Active Customers', value: '3,210', icon: Users, change: '+18.1%' },
                        ].map((stat, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                                    <h3 className="text-3xl font-bold text-brand-dark">{stat.value}</h3>
                                    <p className="text-sm text-green-600 flex items-center mt-2 font-medium">
                                        <TrendingUp size={14} className="mr-1" />
                                        {stat.change} this month
                                    </p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-full text-brand-primary">
                                    <stat.icon size={28} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Sales Bar Chart */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-serif font-bold text-brand-dark mb-6">Monthly Revenue Tracker</h3>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dx={-10} />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Bar dataKey="sales" fill="#bfa15f" radius={[4, 4, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Orders Area Chart */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-serif font-bold text-brand-dark mb-6">Order Volume Trends</h3>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data}>
                                        <defs>
                                            <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#1a1a1a" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dx={-10} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Area type="monotone" dataKey="orders" stroke="#1a1a1a" fillOpacity={1} fill="url(#colorOrders)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
