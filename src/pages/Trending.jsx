import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { Bot, Plus, Star, Flame, TrendingUp } from 'lucide-react';

// --- Sub-Component: Star Rating (Simplified for Trending) ---
const StarRating = ({ initialRating }) => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '1.2rem' }}>
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={16}
                    style={{
                        fill: star <= Math.round(initialRating) ? '#fbbf24' : 'transparent',
                        color: star <= Math.round(initialRating) ? '#fbbf24' : '#475569',
                    }}
                />
            ))}
            <span style={{ color: '#fbbf24', fontSize: '0.85rem', fontWeight: 700, marginLeft: '6px' }}>
                {initialRating ? parseFloat(initialRating).toFixed(1) : '4.0'}/5
            </span>
        </div>
    );
};

const Trending = () => {
    const [trendingBots, setTrendingBots] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTrending();
    }, []);

    const fetchTrending = async () => {
        try {
            setLoading(true);
            const response = await api.get('/api/trending/');
            setTrendingBots(response.data);
        } catch (err) {
            console.error('Error fetching trending bots:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubscribe = async (botId) => {
        try {
            await api.post(`/api/subscribe/${botId}/`);
            alert('Added to your fleet!');
            navigate('/my-bots');
        } catch (err) {
            alert('Failed to subscribe.');
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '5rem', textAlign: 'center', color: '#94a3b8' }}>
                <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
                <p>Analyzing community heatmaps...</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header Section */}
            <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <div style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    background: 'rgba(239, 68, 68, 0.1)', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '2rem',
                    color: '#ef4444',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    marginBottom: '1rem'
                }}>
                    <Flame size={18} />
                    <span>Top Rated This Week</span>
                </div>
                
                <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                    Trending Bots
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    The most powerful and highly-rated AI personalities as voted by the NovaSins community.
                </p>
            </div>

            {/* Trending Grid */}
            {trendingBots.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
                    <TrendingUp size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <p>No bots have hit the "Trending" threshold yet. Be the first to rate one!</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2.5rem'
                }}>
                    {trendingBots.map((bot, index) => (
                        <div key={bot.id} className="glass card-hover" style={{
                            padding: '2.5rem', 
                            borderRadius: '2rem', 
                            position: 'relative',
                            overflow: 'hidden',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            {/* Rank Badge */}
                            <div style={{ 
                                position: 'absolute', 
                                top: '0', 
                                right: '0', 
                                background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                borderBottomLeftRadius: '1.5rem',
                                fontWeight: 800,
                                fontSize: '0.9rem'
                            }}>
                                #{index + 1}
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <div style={{ 
                                    background: 'rgba(96, 165, 250, 0.1)', 
                                    width: 'fit-content',
                                    padding: '0.8rem', 
                                    borderRadius: '1rem',
                                    marginBottom: '1rem'
                                }}>
                                    <Bot size={28} style={{ color: '#60a5fa' }} />
                                </div>
                                <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'white', marginBottom: '0.25rem' }}>
                                    {bot.name}
                                </h3>
                            </div>

                            {/* Rating Display */}
                            <StarRating initialRating={bot.avg_score || bot.average_rating} />

                            <p style={{ 
                                color: '#94a3b8', 
                                fontSize: '0.95rem', 
                                lineHeight: '1.7', 
                                marginBottom: '2.5rem', 
                                flexGrow: 1 
                            }}>
                                {bot.personality ? bot.personality.substring(0, 140) + '...' : "An elite-tier community entity."}
                            </p>

                            <button
                                onClick={() => handleSubscribe(bot.id)}
                                className="primary-btn"
                                style={{ 
                                    width: '100%', 
                                    padding: '1rem', 
                                    borderRadius: '1.2rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                    fontWeight: 700,
                                    fontSize: '1rem'
                                }}
                            >
                                <Plus size={20} />
                                Deploy to My Collection
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Trending;