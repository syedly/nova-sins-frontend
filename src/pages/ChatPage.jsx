import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Send, Bot, User, ChevronLeft, Loader2, ExternalLink } from 'lucide-react';

// 1. Define your Backend URL (Change this if your Django port is different)
const DJANGO_BASE_URL = "http://127.0.0.1:8000";

const ChatPage = () => {
    const { botId } = useParams();
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [botInfo, setBotInfo] = useState(null);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        fetchChatHistory();
        fetchBotDetails();
    }, [botId]);

    useEffect(scrollToBottom, [messages, isTyping]);

    const fetchBotDetails = async () => {
        try {
            const response = await api.get('/api/my-bots/');
            const currentBot = response.data.find(b => b.id === parseInt(botId));
            setBotInfo(currentBot);
        } catch (err) {
            console.error("Could not load bot info", err);
        }
    };

    const fetchChatHistory = async () => {
        try {
            const response = await api.get(`/api/chat/${botId}/`);
            setMessages(response.data);
        } catch (err) {
            console.error("Error fetching history", err);
        }
    };

    // 2. Helper function to format Image URLs
    const getFullImageUrl = (imagePath) => {
        if (!imagePath) return null;
        if (imagePath.startsWith('http')) return imagePath;
        return `${DJANGO_BASE_URL}${imagePath}`;
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

        const userContent = input;
        setInput('');
        setIsTyping(true);

        const tempUserMsg = { id: Date.now(), role: 'user', content: userContent };
        setMessages(prev => [...prev, tempUserMsg]);

        try {
            const response = await api.post(`/api/chat/${botId}/`, { content: userContent });

            // Backend returns { user_message: {...}, bot_message: {...} }
            setMessages(prev => [
                ...prev.filter(m => m.id !== tempUserMsg.id),
                response.data.user_message,
                response.data.bot_message
            ]);
        } catch (err) {
            console.error("Chat error", err);
            alert("Connection error. The brain is offline.");
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div style={{ height: '90vh', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
            {/* Header */}
            <div className="glass" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', zIndex: 10 }}>
                <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                    <ChevronLeft size={24} />
                </button>
                <div style={{ background: 'rgba(96, 165, 250, 0.2)', padding: '0.5rem', borderRadius: '0.75rem' }}>
                    <Bot size={24} style={{ color: '#60a5fa' }} />
                </div>
                <div>
                    <h2 style={{ fontSize: '1.1rem', margin: 0, color: 'white' }}>{botInfo?.name || 'AI Assistant'}</h2>
                    <p style={{ fontSize: '0.75rem', margin: 0, color: '#60a5fa' }}>Multimodal Mode Active</p>
                </div>
            </div>

            {/* Chat Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {messages.map((msg) => (
                    <div key={msg.id} style={{
                        display: 'flex',
                        justifyByContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                        gap: '1rem'
                    }}>
                        {msg.role !== 'user' && <Bot size={32} style={{ color: '#60a5fa', flexShrink: 0 }} />}

                        <div style={{
                            maxWidth: '75%',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem',
                            alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start'
                        }}>
                            {/* Text Bubble */}
                            {msg.content && (
                                <div style={{
                                    padding: '1rem 1.25rem',
                                    borderRadius: msg.role === 'user' ? '1.25rem 1.25rem 0 1.25rem' : '1.25rem 1.25rem 1.25rem 0',
                                    background: msg.role === 'user' ? '#3b82f6' : 'rgba(255,255,255,0.05)',
                                    color: 'white',
                                    fontSize: '0.95rem',
                                    lineHeight: '1.5',
                                    border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                                }}>
                                    {msg.content}
                                </div>
                            )}

                            {/* 3. Image Attachment (Updated with URL Helper) */}
                            {msg.image && (
                                <div style={{
                                    marginTop: '0.5rem',
                                    position: 'relative',
                                    borderRadius: '1rem',
                                    overflow: 'hidden',
                                    border: '2px solid rgba(96, 165, 250, 0.3)',
                                    maxWidth: '400px',
                                    background: '#1e293b'
                                }}>
                                    <img
                                        src={getFullImageUrl(msg.image)}
                                        alt="AI Generated"
                                        style={{ width: '100%', display: 'block', cursor: 'zoom-in' }}
                                        onClick={() => window.open(getFullImageUrl(msg.image), '_blank')}
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/400x300?text=Image+Load+Error"; }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 10,
                                        right: 10,
                                        background: 'rgba(0,0,0,0.6)',
                                        padding: '4px',
                                        borderRadius: '5px'
                                    }}>
                                        <ExternalLink size={14} color="white" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {msg.role === 'user' && <User size={32} style={{ color: '#94a3b8', flexShrink: 0 }} />}
                    </div>
                ))}

                {isTyping && (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Bot size={32} style={{ color: '#60a5fa' }} />
                        <div className="glass" style={{ padding: '0.75rem 1.5rem', borderRadius: '1rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Loader2 size={18} className="animate-spin" />
                            <span style={{ fontSize: '0.85rem' }}>Processing...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} className="glass" style={{ padding: '1.5rem 2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Say 'Draw a rocket' or 'Generate an image of...'"
                        style={{
                            width: '100%',
                            padding: '1.2rem 4rem 1.2rem 1.5rem',
                            borderRadius: '1.25rem',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            color: 'white',
                            outline: 'none',
                            fontSize: '1rem'
                        }}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        style={{
                            position: 'absolute',
                            right: '0.75rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: input.trim() ? '#3b82f6' : 'transparent',
                            border: 'none',
                            color: input.trim() ? 'white' : '#475569',
                            padding: '0.6rem',
                            borderRadius: '0.75rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatPage;