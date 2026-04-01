import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { Bot, Plus, Search, Globe, ChevronRight } from 'lucide-react';

const AllBots = () => {
    const [bots, setBots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchPublicBots();
    }, []);

    const fetchPublicBots = async () => {
        try {
            setLoading(true);
            const response = await api.get('/api/public-bots/');
            setBots(response.data);
        } catch (err) {
            console.error('Error fetching public bots:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubscribe = async (botId) => {
        try {
            await api.post(`/api/subscribe/${botId}/`);
            alert('Added to your fleet!');
            navigate('/my-bots'); // Send them to their collection
        } catch (err) {
            console.error('Subscription error:', err);
            alert('Failed to subscribe. Are you logged in?');
        }
    };

    // Filter bots based on search input
    const filteredBots = bots.filter(bot =>
        bot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bot.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center', color: '#94a3b8' }}>
                <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
                <p>Syncing with the Global Brain...</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header Section */}
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 className="gradient-text" style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>
                    Explore Bots
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
                    Discover specialized AI personalities built by the NovaSins community.
                </p>
            </div>

            {/* Search Bar */}
            <div className="glass" style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                marginBottom: '3rem',
                borderRadius: '1.5rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <Search size={20} style={{ color: '#60a5fa', marginRight: '1rem' }} />
                <input
                    type="text"
                    placeholder="Search by name or capability..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        width: '100%',
                        outline: 'none',
                        fontSize: '1rem'
                    }}
                />
            </div>

            {/* Bots Grid */}
            {filteredBots.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                    <p>No bots matching your search were found.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {filteredBots.map((bot) => (
                        <div key={bot.id} className="glass card-hover" style={{
                            padding: '2rem',
                            borderRadius: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{
                                    background: 'rgba(96, 165, 250, 0.1)',
                                    padding: '0.75rem',
                                    borderRadius: '1rem',
                                    border: '1px solid rgba(96, 165, 250, 0.2)'
                                }}>
                                    <Bot size={24} style={{ color: '#60a5fa' }} />
                                </div>
                                <div style={{
                                    fontSize: '0.7rem',
                                    color: '#60a5fa',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    fontWeight: 700
                                }}>
                                    Public Entity
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem', color: 'white' }}>
                                {bot.name}
                            </h3>

                            <p style={{
                                color: '#94a3b8',
                                fontSize: '0.9rem',
                                lineHeight: '1.6',
                                marginBottom: '2rem',
                                flexGrow: 1
                            }}>
                                {bot.description || "This bot is ready to assist with specialized tasks and conversation."}
                            </p>

                            <button
                                onClick={() => handleSubscribe(bot.id)}
                                className="primary-btn"
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.8rem'
                                }}
                            >
                                <Plus size={18} />
                                Add to My Bots
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AllBots;