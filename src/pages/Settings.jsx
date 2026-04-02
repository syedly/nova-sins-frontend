import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { User, Lock, Trash2, Save, ShieldCheck, Mail } from 'lucide-react';

const Settings = () => {
    const [profile, setProfile] = useState({ username: '', email: '' });
    const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/api/user/profile/'); // Adjust endpoint as needed
            setProfile({ username: res.data.username, email: res.data.email });
        } catch (err) {
            console.error("Failed to load profile", err);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put('/api/user/update/', profile);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update profile.' });
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            setMessage({ type: 'error', text: 'New passwords do not match.' });
            return;
        }
        setLoading(true);
        try {
            await api.post('/api/user/change-password/', {
                old_password: passwords.old,
                new_password: passwords.new
            });
            setPasswords({ old: '', new: '', confirm: '' });
            setMessage({ type: 'success', text: 'Password changed successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Incorrect old password.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '3rem', maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                    Account Settings
                </h1>
                <p style={{ color: '#94a3b8' }}>Update your digital identity and security preferences.</p>
            </div>

            {message.text && (
                <div style={{ 
                    padding: '1rem', 
                    borderRadius: '1rem', 
                    marginBottom: '2rem',
                    background: message.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: message.type === 'success' ? '#4ade80' : '#f87171',
                    border: `1px solid ${message.type === 'success' ? '#22c55e' : '#ef4444'}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <ShieldCheck size={20} />
                    {message.text}
                </div>
            )}

            <div style={{ display: 'grid', gap: '2.5rem' }}>
                
                {/* Profile Section */}
                <section className="glass" style={{ padding: '2rem', borderRadius: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                        <User size={22} style={{ color: '#60a5fa' }} />
                        <h2 style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>Public Profile</h2>
                    </div>
                    <form onSubmit={handleProfileUpdate}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Username</label>
                                <input 
                                    type="text" 
                                    className="glass-input" 
                                    value={profile.username}
                                    onChange={(e) => setProfile({...profile, username: e.target.value})}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '0.8rem', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Email Address</label>
                                <input 
                                    type="email" 
                                    className="glass-input" 
                                    value={profile.email}
                                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '0.8rem', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                />
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="primary-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.8rem 1.5rem' }}>
                            <Save size={18} /> {loading ? 'Saving...' : 'Update Profile'}
                        </button>
                    </form>
                </section>

                {/* Security Section */}
                <section className="glass" style={{ padding: '2rem', borderRadius: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                        <Lock size={22} style={{ color: '#60a5fa' }} />
                        <h2 style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>Security & Password</h2>
                    </div>
                    <form onSubmit={handlePasswordChange}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Current Password</label>
                            <input 
                                type="password" 
                                className="glass-input" 
                                value={passwords.old}
                                onChange={(e) => setPasswords({...passwords, old: e.target.value})}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '0.8rem', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.5rem' }}>New Password</label>
                                <input 
                                    type="password" 
                                    className="glass-input" 
                                    value={passwords.new}
                                    onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '0.8rem', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Confirm New Password</label>
                                <input 
                                    type="password" 
                                    className="glass-input" 
                                    value={passwords.confirm}
                                    onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '0.8rem', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                />
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="primary-btn" style={{ padding: '0.8rem 1.5rem' }}>
                            Change Password
                        </button>
                    </form>
                </section>

                {/* Danger Zone */}
                <section style={{ 
                    padding: '2rem', 
                    borderRadius: '1.5rem', 
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    background: 'rgba(239, 68, 68, 0.05)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                        <Trash2 size={22} style={{ color: '#ef4444' }} />
                        <h2 style={{ color: '#ef4444', fontSize: '1.25rem', fontWeight: 600 }}>Danger Zone</h2>
                    </div>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                        Deleting your account is permanent. All your bots, chat history, and ratings will be wiped from the Global Brain.
                    </p>
                    <button style={{ 
                        background: '#ef4444', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.8rem 1.5rem', 
                        borderRadius: '0.8rem', 
                        fontWeight: 600,
                        cursor: 'pointer'
                    }}>
                        Delete Account
                    </button>
                </section>
            </div>
        </div>
    );
};

export default Settings;