import React, { useState } from 'react';
import {
  Users, BookOpen, Download, TrendingUp,
  ArrowUpRight, ArrowDownRight, Eye, Bell,
  RefreshCw, Calendar, Award, Zap
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, Legend
} from 'recharts';

/* ── data ───────────────────────────────────────────────── */
const monthlyData = [
  { name: 'Jan', users: 4200, downloads: 2800, sessions: 3100 },
  { name: 'Feb', users: 5100, downloads: 3400, sessions: 4200 },
  { name: 'Mar', users: 4700, downloads: 5200, sessions: 3900 },
  { name: 'Apr', users: 6800, downloads: 4100, sessions: 5500 },
  { name: 'May', users: 7200, downloads: 6300, sessions: 6100 },
  { name: 'Jun', users: 8900, downloads: 7100, sessions: 7400 },
  { name: 'Jul', users: 9500, downloads: 8200, sessions: 8200 },
];

const pieData = [
  { name: 'Graduation',    value: 42, color: '#3b82f6' },
  { name: 'Post Grad',     value: 28, color: '#a855f7' },
  { name: 'Programming',   value: 20, color: '#10b981' },
  { name: 'Exam Prep',     value: 10, color: '#f97316' },
];

const recentActivity = [
  { action: 'New user registered', detail: 'Rahul Sharma joined', time: '2 min ago',  color: '#dbeafe', icon: <Users size={16} style={{color:'#3b82f6'}} /> },
  { action: 'PDF uploaded',        detail: 'BBA Sem 3 - Marketing', time: '14 min ago', color: '#d1fae5', icon: <Download size={16} style={{color:'#10b981'}} /> },
  { action: 'Course updated',      detail: 'MCA syllabus revised', time: '1 hr ago',   color: '#f3e8ff', icon: <BookOpen size={16} style={{color:'#a855f7'}} /> },
  { action: 'New enrollment',      detail: 'Python course: 23 students', time: '3 hr ago', color: '#fef3c7', icon: <Award size={16} style={{color:'#f59e0b'}} /> },
  { action: 'High traffic spike',  detail: 'Exam season surge detected', time: '5 hr ago', color: '#ffe4e6', icon: <Zap size={16} style={{color:'#f43f5e'}} /> },
];

const topCourses = [
  { name: 'BBA', category: 'Graduation', students: 4820, pct: 88 },
  { name: 'BCA', category: 'Graduation', students: 3940, pct: 72 },
  { name: 'MBA', category: 'Post Grad',  students: 3210, pct: 58 },
  { name: 'Python', category: 'Programming', students: 2750, pct: 50 },
  { name: 'MCA',  category: 'Post Grad', students: 1900, pct: 35 },
];

const TOOLTIP_STYLE = {
  borderRadius: '12px', border: 'none',
  boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
  fontSize: 13
};

/* ── component ──────────────────────────────────────────── */
const AdminDashboard = () => {
  const [period, setPeriod] = useState('monthly');
  const [refreshing, setRefreshing] = useState(false);

  const stats = [
    {
      label: 'Total Students', value: '12,450', change: '+12%', positive: true,
      icon: <Users size={22} style={{color:'#3b82f6'}} />,
      bg: '#dbeafe', sub: '1,204 active today'
    },
    {
      label: 'Total Courses', value: '48', change: '+3 new', positive: true,
      icon: <BookOpen size={22} style={{color:'#a855f7'}} />,
      bg: '#f3e8ff', sub: '3 pending review'
    },
    {
      label: 'Total Downloads', value: '85,200', change: '+24%', positive: true,
      icon: <Download size={22} style={{color:'#10b981'}} />,
      bg: '#d1fae5', sub: 'This month: 8,300'
    },
    {
      label: 'Avg. Session', value: '18 min', change: '-5%', positive: false,
      icon: <TrendingUp size={22} style={{color:'#f97316'}} />,
      bg: '#ffedd5', sub: 'Target: 25 min'
    },
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:'#64748b' }}>
            <Calendar size={16} />
            {new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={handleRefresh}
            style={{ gap:6, display:'flex', alignItems:'center' }}>
            <RefreshCw size={15} style={{ animation: refreshing ? 'spin 0.8s linear infinite' : 'none' }} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid-4">
        {stats.map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className="flex justify-between items-start" style={{ marginBottom: 16 }}>
              <div className="stat-icon" style={{ background: stat.bg }}>
                {stat.icon}
              </div>
              <div className={`badge ${stat.positive ? 'badge-green' : 'badge-rose'}`}
                style={{ fontSize: 12, gap: 3 }}>
                {stat.positive
                  ? <ArrowUpRight size={13} />
                  : <ArrowDownRight size={13} />}
                {stat.change}
              </div>
            </div>
            <div className="text-xs text-slate-500 font-semibold" style={{ marginBottom: 4 }}>{stat.label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.5px' }}>{stat.value}</div>
            <div className="text-xs text-slate-500" style={{ marginTop: 6 }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2">

        {/* Bar + Line combo */}
        <div className="chart-card">
          <div className="flex justify-between items-start" style={{ marginBottom: 20 }}>
            <div>
              <div className="chart-title">User Growth & Downloads</div>
              <div className="chart-subtitle">Monthly performance overview</div>
            </div>
            <div className="filter-tabs">
              {['monthly', 'weekly'].map(p => (
                <button key={p} className={`filter-tab ${period === p ? 'active' : ''}`}
                  onClick={() => setPeriod(p)}
                  style={{ padding:'5px 12px', fontSize:12 }}>
                  {p.charAt(0).toUpperCase()+p.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorDL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#a855f7" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:12 }} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Area type="monotone" dataKey="users"     stroke="#3b82f6" strokeWidth={2.5} fill="url(#colorUsers)" dot={false} name="Students" />
                <Area type="monotone" dataKey="downloads" stroke="#a855f7" strokeWidth={2.5} fill="url(#colorDL)"    dot={false} name="Downloads" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart */}
        <div className="chart-card">
          <div className="chart-title">Course Distribution</div>
          <div className="chart-subtitle">Enrollment by category</div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="45%" cy="50%" innerRadius={70} outerRadius={105}
                  paddingAngle={4} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend
                  iconType="circle" iconSize={10}
                  formatter={(v) => <span style={{ fontSize:13, color:'#475569' }}>{v}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid-2">

        {/* Top Courses */}
        <div className="card">
          <div className="flex justify-between items-center" style={{ marginBottom: 20 }}>
            <div>
              <div className="chart-title" style={{ fontSize: 16 }}>Top Courses</div>
              <div style={{ fontSize: 13, color:'#64748b', marginTop: 2 }}>By enrollment count</div>
            </div>
            <button className="btn-icon"><Eye size={18} /></button>
          </div>
          <div className="space-y-4">
            {topCourses.map((c, i) => (
              <div key={i}>
                <div className="flex justify-between items-center" style={{ marginBottom: 7 }}>
                  <div>
                    <span className="font-bold" style={{ fontSize: 14 }}>{c.name}</span>
                    <span className="badge badge-blue" style={{ marginLeft: 8, fontSize: 11 }}>{c.category}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{c.students.toLocaleString()}</span>
                </div>
                <div style={{ height: 6, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{
                    width: `${c.pct}%`, height: '100%',
                    background: `linear-gradient(90deg, #3b82f6, #a855f7)`,
                    borderRadius: 99, transition: 'width 1s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="flex justify-between items-center" style={{ marginBottom: 20 }}>
            <div>
              <div className="chart-title" style={{ fontSize: 16 }}>Recent Activity</div>
              <div style={{ fontSize: 13, color:'#64748b', marginTop: 2 }}>Latest platform events</div>
            </div>
            <button className="btn-icon"><Bell size={18} /></button>
          </div>
          {recentActivity.map((a, i) => (
            <div className="activity-item" key={i}>
              <div className="activity-dot" style={{ background: a.color }}>
                {a.icon}
              </div>
              <div>
                <div className="activity-text"><strong>{a.action}</strong></div>
                <div className="activity-text" style={{ color:'#64748b', fontSize:13 }}>{a.detail}</div>
                <div className="activity-time">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sessions Line Chart */}
      <div className="chart-card">
        <div className="flex justify-between items-center" style={{ marginBottom: 20 }}>
          <div>
            <div className="chart-title">Session Activity Trend</div>
            <div className="chart-subtitle">Daily active sessions over the last 7 months</div>
          </div>
        </div>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:12 }} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line type="monotone" dataKey="sessions" stroke="#10b981" strokeWidth={3}
                dot={{ r:5, fill:'#10b981', strokeWidth:0 }}
                activeDot={{ r:7 }} name="Sessions" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
