import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { Bot, MessageSquare, Plus, UserMinus, X, Sparkles, Globe, Lock } from 'lucide-react';

const MyBots = () => {
    const [bots, setBots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Form State for New Bot
    const [formData, setFormData] = useState({
        name: '',
        personality: '',
        is_public: true
    });

    const navigate = useNavigate();

    useEffect(() => {
        fetchMyBots();
    }, []);

    const fetchMyBots = async () => {
        try {
            setLoading(true);
            const response = await api.get('/api/my-bots/');
            setBots(response.data);
        } catch (err) {
            if (err.response?.status === 401) navigate('/login');
            else setError('Failed to load your fleet.');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBot = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/api/my-bots/', formData);
            setBots([response.data, ...bots]); // Add new bot to top of list
            setIsModalOpen(false); // Close Modal
            setFormData({ name: '', personality: '', is_public: true }); // Reset form
        } catch (err) {
            alert('Error creating bot. Please check your inputs.');
        }
    };

    const handleUnsubscribe = async (botId) => {
        if (!window.confirm('Decommission this bot?')) return;
        try {
            await api.post(`/api/unsubscribe/${botId}/`);
            setBots(bots.filter(bot => bot.id !== botId));
        } catch (err) {
            alert('Failed to unsubscribe.');
        }
    };

    if (loading) return <div className="loading-screen">Scanning network...</div>;

    return (
        <div style={{ padding: '3rem', position: 'relative' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '3rem', fontWeight: 900 }}>My Fleet</h1>
                    <p style={{ color: '#94a3b8' }}>Manage and deploy your personal AI entities.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="primary-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 2rem' }}>
                    <Plus size={20} /> Deploy New Bot
                </button>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
                {bots.map((bot) => (
                    <div key={bot.id} className="glass card-hover" style={{ padding: '2rem', borderRadius: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <div style={{ background: 'rgba(96, 165, 250, 0.1)', padding: '0.8rem', borderRadius: '1rem' }}>
                                <Bot size={24} style={{ color: '#60a5fa' }} />
                            </div>
                            <span style={{ 
                                fontSize: '0.7rem', 
                                background: bot.is_public ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255, 255, 255, 0.05)', 
                                color: bot.is_public ? '#4ade80' : '#94a3b8',
                                padding: '0.4rem 0.8rem', 
                                borderRadius: '2rem',
                                border: `1px solid ${bot.is_public ? '#22c55e44' : '#ffffff22'}`,
                                textTransform: 'uppercase',
                                fontWeight: 700
                            }}>
                                {bot.is_public ? 'Public' : 'Private'}
                            </span>
                        </div>
                        <h3 style={{ color: 'white', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>{bot.name}</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', height: '3rem', overflow: 'hidden', marginBottom: '2rem' }}>
                            {bot.personality}
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={() => navigate(`/chat/${bot.id}`)} className="primary-btn" style={{ flex: 1 }}>
                                <MessageSquare size={18} style={{ marginRight: '8px' }} /> Chat
                            </button>
                            <button onClick={() => handleUnsubscribe(bot.id)} className="glass" style={{ padding: '0.8rem', borderRadius: '1rem', color: '#ef4444' }}>
                                <UserMinus size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- CREATE BOT MODAL --- */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '3rem', borderRadius: '2.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ color: 'white', fontSize: '1.8rem', fontWeight: 800 }}>Create New Entity</h2>
                            <X size={24} style={{ color: '#64748b', cursor: 'pointer' }} onClick={() => setIsModalOpen(false)} />
                        </div>

                        <form onSubmit={handleCreateBot}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>Bot Name</label>
                                <input 
                                    required
                                    className="glass-input"
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '1rem', color: 'white' }}
                                    placeholder="e.g. Cyber Oracle"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>Personality & Directives</label>
                                <textarea 
                                    required
                                    className="glass-input"
                                    style={{ width: '100%', height: '120px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '1rem', color: 'white', resize: 'none' }}
                                    placeholder="Describe how this AI should behave..."
                                    value={formData.personality}
                                    onChange={(e) => setFormData({...formData, personality: e.target.value})}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
                                <div 
                                    onClick={() => setFormData({...formData, is_public: true})}
                                    style={{ 
                                        flex: 1, padding: '1rem', borderRadius: '1rem', cursor: 'pointer', textAlign: 'center',
                                        border: `1px solid ${formData.is_public ? '#60a5fa' : 'rgba(255,255,255,0.1)'}`,
                                        background: formData.is_public ? 'rgba(96, 165, 250, 0.1)' : 'transparent'
                                    }}
                                >
                                    <Globe size={18} style={{ color: formData.is_public ? '#60a5fa' : '#64748b', marginBottom: '5px' }} />
                                    <div style={{ fontSize: '0.8rem', color: 'white' }}>Public</div>
                                </div>
                                <div 
                                    onClick={() => setFormData({...formData, is_public: false})}
                                    style={{ 
                                        flex: 1, padding: '1rem', borderRadius: '1rem', cursor: 'pointer', textAlign: 'center',
                                        border: `1px solid ${!formData.is_public ? '#60a5fa' : 'rgba(255,255,255,0.1)'}`,
                                        background: !formData.is_public ? 'rgba(96, 165, 250, 0.1)' : 'transparent'
                                    }}
                                >
                                    <Lock size={18} style={{ color: !formData.is_public ? '#60a5fa' : '#64748b', marginBottom: '5px' }} />
                                    <div style={{ fontSize: '0.8rem', color: 'white' }}>Private</div>
                                </div>
                            </div>

                            <button type="submit" className="primary-btn" style={{ width: '100%', padding: '1.2rem', borderRadius: '1.2rem', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                <Sparkles size={20} /> Initialize AI
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyBots;