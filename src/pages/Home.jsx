import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { LayoutGrid, TrendingUp, MessageSquare, Plus, Zap, Activity } from 'lucide-react';

const Home = () => {
    const [stats, setStats] = useState({ totalBots: 0, recentChats: 0 });
    const navigate = useNavigate();

    // You can fetch these from your existing endpoints
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const botRes = await api.get('/api/my-bots/');
                const chatRes = await api.get('/api/get-user-bots-chats/');
                setStats({
                    totalBots: botRes.data.length,
                    recentChats: chatRes.data.bots.length
                });
            } catch (err) {
                console.error("Error loading dashboard stats", err);
            }
        };
        fetchDashboardData();
    }, []);

    const QuickAction = ({ to, icon: Icon, title, desc, color }) => (
        <Link to={to} className="glass card-hover" style={{ 
            padding: '1.5rem', 
            borderRadius: '1.5rem', 
            textDecoration: 'none', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
            <div style={{ background: `${color}20`, padding: '0.75rem', borderRadius: '1rem', width: 'fit-content' }}>
                <Icon size={24} style={{ color: color }} />
            </div>
            <div>
                <h3 style={{ color: 'white', fontWeight: 700, marginBottom: '0.25rem' }}>{title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{desc}</p>
            </div>
        </Link>
    );

    return (
        <div style={{ padding: '3rem', maxWidth: '1100px', margin: '0 auto' }}>
            {/* Hero Section */}
            <div style={{ marginBottom: '4rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>
                    Welcome back, Operative
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>
                    The NovaSins network is online. Your fleet is standing by.
                </p>
            </div>

            {/* Stats Overview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Activity style={{ color: '#60a5fa' }} />
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white' }}>{stats.totalBots}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>Active Bots</div>
                    </div>
                </div>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <MessageSquare style={{ color: '#a78bfa' }} />
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white' }}>{stats.recentChats}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>Recent Conversations</div>
                    </div>
                </div>
            </div>

            {/* Quick Actions Grid */}
            <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Zap size={20} style={{ color: '#fbbf24' }} /> Quick Access
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <QuickAction 
                    to="/all-bots" 
                    icon={LayoutGrid} 
                    title="Explore Galaxy" 
                    desc="Discover new AI entities built by the community." 
                    color="#60a5fa" 
                />
                <QuickAction 
                    to="/trending" 
                    icon={TrendingUp} 
                    title="Trending Now" 
                    desc="See which bots are dominating the ratings." 
                    color="#ef4444" 
                />
                <QuickAction 
                    to="/my-bots" 
                    icon={Plus} 
                    title="Create Bot" 
                    desc="Deploy a new custom AI with unique personality." 
                    color="#22c55e" 
                />
                <QuickAction 
                    to="/chats" 
                    icon={MessageSquare} 
                    title="Resume Comms" 
                    desc="Jump back into your recent active chats." 
                    color="#a78bfa" 
                />
            </div>

            {/* Footer Logout (Optional placement) */}
            <div style={{ marginTop: '5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', textAlign: 'center' }}>
                 <Link to="/login" style={{ color: '#ef4444', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
                    Secure Sign Out
                </Link>
            </div>
        </div>
    );
};

export default Home;