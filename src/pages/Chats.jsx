import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Chats = () => {
    const [bots, setBots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRecentChats = async () => {
            // Get the token from wherever you stored it during login (localStorage is common)
            const token = localStorage.getItem('token'); 

            try {
                const response = await axios.get('http://localhost:8000/api/get_user_bots_chats/', {
                    headers: {
                        'Authorization': `Token ${token}`
                    }
                });
                // We access .bots because your Django response is {"bots": [...]}
                setBots(response.data.bots);
            } catch (err) {
                console.error("Error fetching chats:", err);
                setError("Failed to load recent chats.");
            } finally {
                setLoading(false);
            }
        };

        fetchRecentChats();
    }, []);

    return (
        <div style={{ padding: '3rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Recent Chats</h1>
            <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Connect with your bots and pick up where you left off.</p>

            {loading && <p style={{ color: '#fff' }}>Loading your conversations...</p>}
            {error && <p style={{ color: '#ef4444' }}>{error}</p>}

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
                {!loading && bots.length === 0 && (
                    <p style={{ color: '#64748b' }}>No recent chats found. Start a conversation!</p>
                )}
                
                {bots.map((bot) => (
                    <div 
                        key={bot.id} 
                        style={{ 
                            background: '#1e293b', 
                            padding: '1.5rem', 
                            borderRadius: '12px',
                            border: '1px solid #334155',
                            cursor: 'pointer'
                        }}
                        onClick={() => window.location.href = `/chat/${bot.id}`}
                    >
                        <h3 style={{ color: '#f8fafc', margin: '0 0 0.5rem 0' }}>{bot.name}</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>
                            {bot.personality ? bot.personality.substring(0, 60) + '...' : 'No personality set'}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Chats;