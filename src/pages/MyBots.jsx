import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { Bot, MessageSquare, Plus, Trash2, UserMinus } from 'lucide-react';

const MyBots = () => {
    const [bots, setBots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchMyBots();
    }, []);

    const fetchMyBots = async () => {
        try {
            setLoading(true);
            // Ensure the slash is at the end to avoid Django 500/redirect errors
            const response = await api.get('/api/my-bots/');
            setBots(response.data);
            setError('');
        } catch (err) {
            console.error('Error fetching bots:', err);
            if (err.response?.status === 401) {
                setError('Session expired. Please log in again.');
                navigate('/login');
            } else {
                setError('Failed to load your bots.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleUnsubscribe = async (botId) => {
        if (!window.confirm('Are you sure you want to unsubscribe from this bot?')) return;
        try {
            await api.post(`/api/unsubscribe/${botId}/`);
            setBots(bots.filter(bot => bot.id !== botId));
            alert('Unsubscribed successfully');
        } catch (err) {
            console.error('Unsubscribe error:', err);
            alert('Failed to unsubscribe.');
        }
    };

    const handleChat = (botId) => {
        navigate(`/chat/${botId}`);
    };

    if (loading) {
        return (
            <div style={{ padding: '3rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <div className="spinner" style={{ marginBottom: '1rem' }}></div>
                    <p style={{ color: '#94a3b8' }}>Scanning your bot fleet...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ padding: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0 }}>My Bots</h1>
                    <p style={{ color: '#94a3b8', margin: '0.5rem 0 0 0' }}>Your personal AI companions and tools.</p>
                </div>
                <button onClick={() => navigate('/create-bot')} className="primary-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={20} />
                    Create New Bot
                </button>
            </div>

            {error && (
                <div className="glass" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
                    {error}
                </div>
            )}

            {bots.length === 0 && !error ? (
                <div className="glass" style={{ padding: '5rem', textAlign: 'center' }}>
                    <Bot size={64} style={{ margin: '0 auto 1.5rem', opacity: 0.5 }} />
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No bots found</h2>
                    <p style={{ color: '#94a3b8', maxWidth: '400px', margin: '0 auto 2rem' }}>
                        You haven't created or subscribed to any bots yet.
                    </p>
                    <button onClick={() => navigate('/public-bots')} className="secondary-btn">
                        Explore Global Directory
                    </button>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                    {bots.map((bot) => (
                        <div key={bot.id} className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{
                                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))',
                                    width: '50px', height: '50px', borderRadius: '1rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255, 255, 255, 0.1)'
                                }}>
                                    {/* FIXED WEBKIT STYLE KEY BELOW */}
                                    <Bot size={28} style={{ WebkitTextFillColor: 'initial', color: '#60a5fa' }} />
                                </div>
                                <span className="badge-active">Active</span>
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'white' }}>
                                    {bot.name}
                                </h3>
                                <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: '1.6', height: '3.2rem', overflow: 'hidden' }}>
                                    {bot.description || 'No description provided.'}
                                </p>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                                <button
                                    onClick={() => handleChat(bot.id)}
                                    className="primary-btn"
                                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                                >
                                    <MessageSquare size={18} />
                                    Chat
                                </button>
                                <button
                                    onClick={() => handleUnsubscribe(bot.id)}
                                    className="icon-btn-danger"
                                    title="Unsubscribe"
                                    style={{
                                        width: '45px', height: '45px', borderRadius: '0.75rem',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#ef4444'
                                    }}
                                >
                                    <UserMinus size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBots;