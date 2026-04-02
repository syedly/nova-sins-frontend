import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { Bot, Plus, Search, Star, BarChart2, ChevronDown, ChevronUp } from 'lucide-react';

// --- Sub-Component: Star Rating & Percentage Distribution ---
const StarRating = ({ botId, initialRating, userRating }) => {
    const [rating, setRating] = useState(userRating || 0);
    const [hover, setHover] = useState(0);
    const [showStats, setShowStats] = useState(false);
    const [stats, setStats] = useState(null);
    const [loadingStats, setLoadingStats] = useState(false);

    const handleRate = async (e, score) => {
        e.stopPropagation();
        try {
            await api.post(`/api/rate-bot/${botId}/`, { score });
            setRating(score);
            // Refresh stats if they are currently visible
            if (showStats) fetchStats();
        } catch (err) {
            console.error('Rating error:', err);
        }
    };

    const fetchStats = async () => {
        setLoadingStats(true);
        try {
            const response = await api.get(`/api/bot-stats/${botId}/`);
            setStats(response.data);
        } catch (err) {
            console.error('Error fetching rating stats:', err);
        } finally {
            setLoadingStats(false);
        }
    };

    const toggleStats = (e) => {
        e.stopPropagation();
        if (!showStats && !stats) {
            fetchStats();
        }
        setShowStats(!showStats);
    };

    return (
        <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Star Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            size={18}
                            onClick={(e) => handleRate(e, star)}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                            style={{
                                cursor: 'pointer',
                                fill: star <= (hover || rating) ? '#fbbf24' : 'transparent',
                                color: star <= (hover || rating) ? '#fbbf24' : '#475569',
                                transition: 'transform 0.1s'
                            }}
                        />
                    ))}
                    <span style={{ color: '#94a3b8', fontSize: '0.8rem', marginLeft: '6px' }}>
                        {initialRating > 0 ? `${initialRating}/5` : '0/5'}
                    </span>
                </div>

                {/* Stats Toggle Button */}
                <button 
                    onClick={toggleStats}
                    style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: showStats ? '#60a5fa' : '#64748b', 
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.75rem'
                    }}
                >
                    <BarChart2 size={16} />
                    {showStats ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
            </div>

            {/* Percentage Distribution Bars */}
            {showStats && (
                <div className="glass" style={{ 
                    marginTop: '1rem', 
                    padding: '1rem', 
                    borderRadius: '1rem', 
                    background: 'rgba(0,0,0,0.2)',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    {loadingStats ? (
                        <p style={{ fontSize: '0.7rem', color: '#64748b', textAlign: 'center' }}>Loading metrics...</p>
                    ) : stats ? (
                        [5, 4, 3, 2, 1].map((num) => (
                            <div key={num} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                                <span style={{ color: '#94a3b8', fontSize: '0.7rem', width: '12px' }}>{num}</span>
                                <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{ 
                                        width: `${stats.percentages[num]}%`, 
                                        height: '100%', 
                                        background: '#60a5fa', 
                                        boxShadow: '0 0 8px rgba(96, 165, 250, 0.4)',
                                        transition: 'width 0.4s ease-out' 
                                    }} />
                                </div>
                                <span style={{ color: '#64748b', fontSize: '0.7rem', width: '30px', textAlign: 'right' }}>
                                    {Math.round(stats.percentages[num])}%
                                </span>
                            </div>
                        ))
                    ) : null}
                    {stats && (
                        <div style={{ textAlign: 'center', fontSize: '0.65rem', color: '#475569', marginTop: '8px' }}>
                            Based on {stats.total_ratings} community reviews
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// --- Main Page Component ---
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
            navigate('/my-bots');
        } catch (err) {
            console.error('Subscription error:', err);
            alert('Failed to subscribe.');
        }
    };

    const filteredBots = bots.filter(bot =>
        bot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bot.personality?.toLowerCase().includes(searchQuery.toLowerCase())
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
            {/* Header */}
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 className="gradient-text" style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>
                    Explore Bots
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
                    Discover specialized AI personalities built by the NovaSins community.
                </p>
            </div>

            {/* Search */}
            <div className="glass" style={{
                display: 'flex', alignItems: 'center', padding: '0.75rem 1.5rem',
                marginBottom: '3rem', borderRadius: '1.5rem', border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <Search size={20} style={{ color: '#60a5fa', marginRight: '1rem' }} />
                <input
                    type="text"
                    placeholder="Search by name or capability..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none', fontSize: '1rem' }}
                />
            </div>

            {/* Grid */}
            {filteredBots.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#475569', padding: '4rem' }}>
                    <p>No entities found matching your search parameters.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem'
                }}>
                    {filteredBots.map((bot) => (
                        <div key={bot.id} className="glass card-hover" style={{
                            padding: '2rem', borderRadius: '1.5rem', display: 'flex', flexDirection: 'column'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                <div style={{ 
                                    background: 'rgba(96, 165, 250, 0.1)', 
                                    padding: '0.75rem', 
                                    borderRadius: '1rem',
                                    border: '1px solid rgba(96, 165, 250, 0.2)' 
                                }}>
                                    <Bot size={24} style={{ color: '#60a5fa' }} />
                                </div>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    color: '#60a5fa', 
                                    fontWeight: 800, 
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase'
                                }}>
                                    Public Entity
                                </span>
                            </div>

                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', color: 'white' }}>
                                {bot.name}
                            </h3>

                            {/* Integrated Rating & Percentages Component */}
                            <StarRating 
                                botId={bot.id} 
                                initialRating={bot.average_rating} 
                                userRating={bot.user_rating} 
                            />

                            <p style={{ 
                                color: '#94a3b8', 
                                fontSize: '0.9rem', 
                                lineHeight: '1.6', 
                                marginBottom: '2rem', 
                                flexGrow: 1 
                            }}>
                                {bot.personality ? 
                                    (bot.personality.length > 120 ? bot.personality.substring(0, 120) + '...' : bot.personality) 
                                    : "This bot is ready for deployment in specialized community tasks."
                                }
                            </p>

                            <button
                                onClick={() => handleSubscribe(bot.id)}
                                className="primary-btn"
                                style={{ 
                                    width: '100%', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center', 
                                    gap: '0.6rem',
                                    padding: '0.9rem',
                                    borderRadius: '1rem',
                                    fontWeight: 600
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