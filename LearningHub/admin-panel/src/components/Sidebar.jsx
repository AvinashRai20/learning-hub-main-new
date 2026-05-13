import React, { useState } from 'react';
import {
  LayoutDashboard, GraduationCap, Upload,
  Users, BarChart3, LogOut, X, BookOpen
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const [confirmLogout, setConfirmLogout] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard',       icon: <LayoutDashboard size={19} />, badge: null },
    { id: 'courses',   label: 'Manage Courses',  icon: <GraduationCap   size={19} />, badge: null },
    { id: 'upload',    label: 'Upload Material', icon: <Upload          size={19} />, badge: null },
    { id: 'users',     label: 'Manage Users',    icon: <Users           size={19} />, badge: '12' },
    { id: 'analysis',  label: 'Analytics',       icon: <BarChart3       size={19} />, badge: null },
  ];

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <aside className="admin-sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">LH</div>
        <div>
          <div className="sidebar-logo-text">LearningHub</div>
          <div className="sidebar-logo-badge">Admin</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="sidebar-section-label">Main Menu</div>

        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge && (
              <span className="sidebar-item-badge">{item.badge}</span>
            )}
          </button>
        ))}

        <div className="sidebar-section-label" style={{ marginTop: 8 }}>Resources</div>
        <button
          onClick={() => window.open('http://localhost:5173', '_blank')}
          className="sidebar-item"
        >
          <BookOpen size={19} />
          <span>View Student Site</span>
        </button>
      </nav>

      {/* Logout confirm overlay */}
      {confirmLogout && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
          zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="modal" style={{ maxWidth: 360 }}>
            <div className="modal-header">
              <h3>Confirm Logout</h3>
              <button className="btn-icon" onClick={() => setConfirmLogout(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p className="text-slate-500">Are you sure you want to logout from the admin panel?</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setConfirmLogout(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleLogout}>Yes, Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Profile + Logout */}
      <div className="sidebar-profile">
        <div className="sidebar-avatar">A</div>
        <div className="sidebar-profile-info">
          <div className="sidebar-profile-name">Admin User</div>
          <div className="sidebar-profile-role">Super Admin</div>
        </div>
        <button
          className="btn-icon"
          title="Logout"
          onClick={() => setConfirmLogout(true)}
          style={{ color: '#94a3b8' }}
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
