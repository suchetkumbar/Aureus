import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Receipt,
    PieChart,
    MessageSquare,
    Target
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { path: '/', label: 'Overview', icon: LayoutDashboard },
    { path: '/transactions', label: 'Transactions', icon: Receipt },
    { path: '/analytics', label: 'Analytics', icon: PieChart },
    { path: '/advisor', label: 'AI Advisor', icon: MessageSquare },
    { path: '/budget', label: 'Budget & Goals', icon: Target },
];

export default function Sidebar() {
    return (
        <aside className="sidebar glass">
            <div className="sidebar-header">
                <div className="logo-icon">💰</div>
                <h1 className="logo-text">Aureus</h1>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} className="nav-icon" />
                            <span className="nav-label">{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="avatar">A</div>
                    <div className="user-info">
                        <span className="user-name">Aureus User</span>
                        <span className="user-role">Free Plan</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
