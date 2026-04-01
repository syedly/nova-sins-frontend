import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', padding: '0 2rem' }}>
            <div className="glass" style={{ padding: '4rem', textAlign: 'center', maxWidth: '600px' }}>
                <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1.5rem' }}>Welcome to Nova Sins</h1>
                <p style={{ color: '#94a3b8', fontSize: '1.125rem', marginBottom: '2.5rem', lineHeight: '1.7' }}>
                    You've successfully signed in to the core. Explore the galaxy or manage your fleet with ease.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button className="primary-btn">Go to Dashboard</button>
                    <Link to="/login" style={{ 
                        padding: '0.8rem 1.5rem', 
                        borderRadius: '0.75rem', 
                        border: '1px solid rgba(255, 255, 255, 0.1)', 
                        color: 'white', 
                        textDecoration: 'none', 
                        fontWeight: 600,
                        background: 'rgba(255, 255, 255, 0.05)',
                        transition: 'all 0.3s ease'
                    }}>
                        Log Out
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
