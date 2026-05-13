import React, { useState } from 'react';
import {
  Search, Filter, MoreVertical, UserCheck, UserX,
  Mail, Shield, Trash2, Eye, X, CheckCircle, AlertTriangle
} from 'lucide-react';

const INIT_USERS = [
  { id: 1,  name: 'Rahul Sharma',   email: 'rahul@gmail.com',   role: 'Student', course: 'BBA', joined: '2026-01-12', status: 'Active',  lastSeen: '2 hr ago'   },
  { id: 2,  name: 'Priya Singh',    email: 'priya@gmail.com',   role: 'Student', course: 'BCA', joined: '2026-02-03', status: 'Active',  lastSeen: '1 day ago'  },
  { id: 3,  name: 'Arjun Mehta',    email: 'arjun@gmail.com',   role: 'Student', course: 'MBA', joined: '2026-02-18', status: 'Banned',  lastSeen: '5 days ago' },
  { id: 4,  name: 'Sneha Kapoor',   email: 'sneha@gmail.com',   role: 'Student', course: 'MCA', joined: '2026-03-01', status: 'Active',  lastSeen: '30 min ago' },
  { id: 5,  name: 'Vikram Rao',     email: 'vikram@gmail.com',  role: 'Student', course: 'BCA', joined: '2026-03-14', status: 'Active',  lastSeen: 'Just now'   },
  { id: 6,  name: 'Kavya Nair',     email: 'kavya@gmail.com',   role: 'Student', course: 'BBA', joined: '2026-03-22', status: 'Inactive',lastSeen: '2 weeks ago'},
  { id: 7,  name: 'Rohan Gupta',    email: 'rohan@gmail.com',   role: 'Student', course: 'Python', joined: '2026-04-05', status: 'Active', lastSeen: '3 hr ago' },
  { id: 8,  name: 'Ananya Patel',   email: 'ananya@gmail.com',  role: 'Admin',   course: '—',   joined: '2025-11-10', status: 'Active',  lastSeen: 'Just now'   },
  { id: 9,  name: 'Dev Kumar',      email: 'dev@gmail.com',     role: 'Student', course: 'MBA', joined: '2026-04-18', status: 'Active',  lastSeen: '1 hr ago'   },
  { id: 10, name: 'Pooja Verma',    email: 'pooja@gmail.com',   role: 'Student', course: 'BBA', joined: '2026-05-02', status: 'Inactive',lastSeen: '1 week ago' },
];

const Toast = ({ msg, type, onClose }) => (
  <div className={`toast ${type}`}>
    {type === 'success' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
    {msg}
    <button onClick={onClose}
      style={{ background:'none', border:'none', color:'inherit', cursor:'pointer', marginLeft:8 }}>
      <X size={16} />
    </button>
  </div>
);

/* ── User Detail Modal ──────────────────────────────── */
const UserModal = ({ user, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal" style={{ maxWidth: 460 }} onClick={e => e.stopPropagation()}>
      <div className="modal-header">
        <h3>👤 User Profile</h3>
        <button className="btn-icon" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        {/* Avatar */}
        <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:24 }}>
          <div style={{
            width:64, height:64, borderRadius:'50%',
            background:'linear-gradient(135deg,#3b82f6,#a855f7)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:26, fontWeight:800, color:'white', flexShrink:0
          }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:'#0f172a' }}>{user.name}</div>
            <div style={{ fontSize:13, color:'#64748b' }}>{user.email}</div>
            <div style={{ marginTop:6 }}>
              <span className={`badge ${user.status==='Active'?'badge-green':user.status==='Banned'?'badge-rose':'badge-amber'}`}>
                {user.status}
              </span>
              <span className={`badge ${user.role==='Admin'?'badge-purple':'badge-blue'}`} style={{ marginLeft:6 }}>
                {user.role}
              </span>
            </div>
          </div>
        </div>
        {/* Details */}
        {[
          { label:'Course',    value: user.course },
          { label:'Joined',    value: user.joined },
          { label:'Last Seen', value: user.lastSeen },
          { label:'User ID',   value: `#${user.id}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ display:'flex', justifyContent:'space-between', padding:'12px 0', borderBottom:'1px solid #f1f5f9' }}>
            <span style={{ fontSize:13, color:'#64748b', fontWeight:600 }}>{label}</span>
            <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>{value}</span>
          </div>
        ))}
      </div>
      <div className="modal-footer">
        <button className="btn btn-ghost" onClick={onClose}>Close</button>
        <button className="btn btn-primary">
          <Mail size={15} /> Send Email
        </button>
      </div>
    </div>
  </div>
);

/* ── Main Component ─────────────────────────────────── */
const UserManagement = () => {
  const [users, setUsers]         = useState(INIT_USERS);
  const [search, setSearch]       = useState('');
  const [filterStatus, setFilter] = useState('All');
  const [selected, setSelected]   = useState([]);
  const [viewUser, setViewUser]   = useState(null);
  const [toast, setToast]         = useState(null);
  const [openMenu, setOpenMenu]   = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    const matchSearch = u.name.toLowerCase().includes(q) ||
                        u.email.toLowerCase().includes(q) ||
                        u.course.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'All' || u.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const toggleSelect = (id) =>
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const toggleAll = () =>
    setSelected(selected.length === filtered.length ? [] : filtered.map(u => u.id));

  const updateStatus = (id, status) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
    setOpenMenu(null);
    const name = users.find(u => u.id === id)?.name;
    showToast(`${name} is now ${status}.`, status === 'Banned' ? 'error' : 'success');
  };

  const deleteUser = (id) => {
    const name = users.find(u => u.id === id)?.name;
    setUsers(prev => prev.filter(u => u.id !== id));
    setOpenMenu(null);
    showToast(`${name} has been removed.`, 'error');
  };

  const bulkAction = (action) => {
    if (action === 'ban') {
      setUsers(prev => prev.map(u => selected.includes(u.id) ? { ...u, status:'Banned' } : u));
      showToast(`${selected.length} users banned.`, 'error');
    } else if (action === 'activate') {
      setUsers(prev => prev.map(u => selected.includes(u.id) ? { ...u, status:'Active' } : u));
      showToast(`${selected.length} users activated.`);
    } else if (action === 'delete') {
      setUsers(prev => prev.filter(u => !selected.includes(u.id)));
      showToast(`${selected.length} users deleted.`, 'error');
    }
    setSelected([]);
  };

  const statusBadge = (s) => {
    if (s === 'Active')   return <span className="badge badge-green">● Active</span>;
    if (s === 'Banned')   return <span className="badge badge-rose">● Banned</span>;
    if (s === 'Inactive') return <span className="badge badge-amber">● Inactive</span>;
  };

  const stats = [
    { label:'Total Users',    value: users.length,                            color:'#3b82f6', bg:'#dbeafe' },
    { label:'Active',         value: users.filter(u=>u.status==='Active').length,  color:'#10b981', bg:'#d1fae5' },
    { label:'Inactive',       value: users.filter(u=>u.status==='Inactive').length,color:'#f59e0b', bg:'#fef3c7' },
    { label:'Banned',         value: users.filter(u=>u.status==='Banned').length,  color:'#f43f5e', bg:'#ffe4e6' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Manage Users</h1>
          <p>View, manage, ban or remove registered students and admins.</p>
        </div>
      </div>

      {/* Mini stats */}
      <div className="grid-4">
        {stats.map((s, i) => (
          <div className="card" key={i} style={{ padding:16, display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, fontWeight:800, color:s.color, flexShrink:0 }}>
              {s.value}
            </div>
            <div style={{ fontSize:13, color:'#64748b', fontWeight:600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <div className="table-header" style={{ flexWrap:'wrap', gap:12 }}>
          <div className="search-box">
            <Search size={16} />
            <input placeholder="Search by name, email, course..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
            <div className="filter-tabs">
              {['All','Active','Inactive','Banned'].map(s => (
                <button key={s} className={`filter-tab ${filterStatus===s?'active':''}`}
                  onClick={() => setFilter(s)}>{s}</button>
              ))}
            </div>

            {selected.length > 0 && (
              <div style={{ display:'flex', gap:6, alignItems:'center', marginLeft:8 }}>
                <span style={{ fontSize:13, fontWeight:600, color:'#3b82f6' }}>{selected.length} selected</span>
                <button className="btn btn-ghost btn-sm" onClick={() => bulkAction('activate')} style={{ gap:4 }}>
                  <UserCheck size={14} /> Activate
                </button>
                <button className="btn btn-sm" style={{ background:'#fef2f2', color:'#f43f5e', border:'1px solid #fecaca', gap:4 }}
                  onClick={() => bulkAction('ban')}>
                  <UserX size={14} /> Ban
                </button>
                <button className="btn btn-sm" style={{ background:'#fef2f2', color:'#f43f5e', border:'1px solid #fecaca', gap:4 }}
                  onClick={() => bulkAction('delete')}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding:'60px 20px', textAlign:'center', color:'#94a3b8' }}>
            <div style={{ fontSize:40, marginBottom:12 }}>👥</div>
            <p style={{ fontWeight:600 }}>No users found</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th style={{ width:40 }}>
                  <input type="checkbox"
                    checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    style={{ cursor:'pointer', width:16, height:16 }} />
                </th>
                <th>User</th>
                <th>Course</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Last Seen</th>
                <th>Status</th>
                <th style={{ textAlign:'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} style={{ opacity: user.status==='Banned' ? 0.65 : 1 }}>
                  <td>
                    <input type="checkbox"
                      checked={selected.includes(user.id)}
                      onChange={() => toggleSelect(user.id)}
                      style={{ cursor:'pointer', width:16, height:16 }} />
                  </td>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                      <div style={{
                        width:36, height:36, borderRadius:'50%',
                        background:'linear-gradient(135deg,#3b82f6,#a855f7)',
                        display:'flex', alignItems:'center', justifyContent:'center',
                        fontSize:14, fontWeight:700, color:'white', flexShrink:0
                      }}>{user.name.charAt(0)}</div>
                      <div>
                        <div style={{ fontWeight:700, fontSize:14, color:'#0f172a' }}>{user.name}</div>
                        <div style={{ fontSize:12, color:'#94a3b8' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize:13 }}>{user.course}</td>
                  <td>
                    <span className={`badge ${user.role==='Admin'?'badge-purple':'badge-blue'}`}>
                      {user.role==='Admin' && <Shield size={11} />}
                      {user.role}
                    </span>
                  </td>
                  <td style={{ fontSize:13, color:'#64748b' }}>{user.joined}</td>
                  <td style={{ fontSize:13, color:'#94a3b8' }}>{user.lastSeen}</td>
                  <td>{statusBadge(user.status)}</td>
                  <td>
                    <div style={{ display:'flex', justifyContent:'flex-end', gap:4, position:'relative' }}>
                      <button className="btn-icon edit" title="View profile"
                        onClick={() => setViewUser(user)}><Eye size={16} /></button>
                      <button className="btn-icon" title="More options"
                        onClick={() => setOpenMenu(openMenu===user.id ? null : user.id)}>
                        <MoreVertical size={16} />
                      </button>
                      {openMenu === user.id && (
                        <div style={{
                          position:'absolute', top:36, right:0, background:'white',
                          border:'1px solid #e2e8f0', borderRadius:12, boxShadow:'0 10px 25px rgba(0,0,0,0.12)',
                          zIndex:50, minWidth:160, overflow:'hidden'
                        }}>
                          {user.status !== 'Active' && (
                            <button onClick={() => updateStatus(user.id, 'Active')}
                              style={{ display:'flex', alignItems:'center', gap:8, width:'100%', padding:'10px 16px', background:'none', border:'none', cursor:'pointer', fontSize:14, color:'#10b981', textAlign:'left' }}>
                              <UserCheck size={15} /> Activate
                            </button>
                          )}
                          {user.status !== 'Banned' && (
                            <button onClick={() => updateStatus(user.id, 'Banned')}
                              style={{ display:'flex', alignItems:'center', gap:8, width:'100%', padding:'10px 16px', background:'none', border:'none', cursor:'pointer', fontSize:14, color:'#f97316', textAlign:'left' }}>
                              <UserX size={15} /> Ban User
                            </button>
                          )}
                          <div style={{ height:1, background:'#f1f5f9', margin:'4px 0' }} />
                          <button onClick={() => deleteUser(user.id)}
                            style={{ display:'flex', alignItems:'center', gap:8, width:'100%', padding:'10px 16px', background:'none', border:'none', cursor:'pointer', fontSize:14, color:'#f43f5e', textAlign:'left' }}>
                            <Trash2 size={15} /> Remove User
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div style={{ padding:'12px 20px', borderTop:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:13, color:'#94a3b8' }}>
            Showing {filtered.length} of {users.length} users
          </span>
          {selected.length > 0 && (
            <span style={{ fontSize:13, color:'#3b82f6', fontWeight:600 }}>
              {selected.length} selected
            </span>
          )}
        </div>
      </div>

      {/* Click outside to close menu */}
      {openMenu && (
        <div style={{ position:'fixed', inset:0, zIndex:40 }} onClick={() => setOpenMenu(null)} />
      )}

      {/* User detail modal */}
      {viewUser && <UserModal user={viewUser} onClose={() => setViewUser(null)} />}

      {/* Toast */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default UserManagement;
