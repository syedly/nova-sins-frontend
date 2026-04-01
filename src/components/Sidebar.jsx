import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Settings, 
  Bot, 
  TrendingUp, 
  Globe, 
  MessageSquare, 
  LogOut,
  Sparkles
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Home', path: '/home', icon: Home },
        { name: 'My Bots', path: '/my-bots', icon: Bot },
        { name: 'Trending', path: '/trending', icon: TrendingUp },
        { name: 'All Bots', path: '/all-bots', icon: Globe },
        { name: 'Chats', path: '/chats', icon: MessageSquare },
        { name: 'Settings', path: '/settings', icon: Settings },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ 
                        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', 
                        padding: '0.5rem', 
                        borderRadius: '0.5rem',
                        display: 'flex'
                    }}>
                        <Sparkles size={24} color="white" />
                    </div>
                    <span style={{ 
                        fontSize: '1.5rem', 
                        fontWeight: 800, 
                        letterSpacing: '-0.025em',
                        color: 'white'
                    }}>Nova Sins</span>
                </div>
            </div>

            <nav className="nav-links">
                {navItems.map((item) => (
                    <NavLink 
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <NavLink to="/login" className="sidebar-link" style={{ color: '#ef4444' }}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;
