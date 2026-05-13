import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, CheckCircle, AlertTriangle } from 'lucide-react';

const INITIAL_COURSES = [
  { id: 1, name: 'BBA', category: 'Graduation',     semesters: 6, subjects: 24, students: 4820, status: 'Active' },
  { id: 2, name: 'BCA', category: 'Graduation',     semesters: 6, subjects: 22, students: 3940, status: 'Active' },
  { id: 3, name: 'MBA', category: 'Post Graduation', semesters: 4, subjects: 20, students: 3210, status: 'Active' },
  { id: 4, name: 'MCA', category: 'Post Graduation', semesters: 4, subjects: 18, students: 1900, status: 'Active' },
  { id: 5, name: 'Python', category: 'Programming', semesters: 1, subjects: 12, students: 2750, status: 'Active' },
  { id: 6, name: 'B.Com', category: 'Graduation',   semesters: 6, subjects: 20, students: 2100, status: 'Draft'  },
  { id: 7, name: 'Java',  category: 'Programming',  semesters: 1, subjects: 10, students: 1200, status: 'Draft'  },
];

const BLANK_FORM = { name: '', category: 'Graduation', semesters: 1, subjects: 0, status: 'Active' };
const CATEGORIES = ['Graduation', 'Post Graduation', 'Programming', 'Exam Prep'];
const FILTER_CATS = ['All', ...CATEGORIES];

/* ── Toast ─────────────────────────────────────────── */
const Toast = ({ msg, type, onClose }) => (
  <div className={`toast ${type}`} style={{ display:'flex', alignItems:'center', gap:10 }}>
    {type === 'success' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
    {msg}
    <button onClick={onClose} style={{ background:'none', border:'none', color:'inherit', cursor:'pointer', marginLeft:8 }}>
      <X size={16} />
    </button>
  </div>
);

/* ── Modal ─────────────────────────────────────────── */
const CourseModal = ({ mode, data, onClose, onSave }) => {
  const [form, setForm] = useState(data || BLANK_FORM);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())           e.name = 'Course name is required';
    if (form.semesters < 1)          e.semesters = 'Min 1 semester';
    if (form.subjects < 0)           e.subjects  = 'Cannot be negative';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{mode === 'add' ? '➕ Add New Course' : '✏️ Edit Course'}</h3>
          <button className="btn-icon" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="modal-body space-y-4">
          {/* Name */}
          <div className="form-group">
            <label className="form-label">Course Name *</label>
            <input className="form-input" placeholder="e.g. BBA, MCA, Python..."
              value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            {errors.name && <span style={{ color:'#f43f5e', fontSize:12 }}>{errors.name}</span>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category *</label>
            <select className="form-select" value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="grid-2">
            {/* Semesters */}
            <div className="form-group">
              <label className="form-label">Semesters</label>
              <input type="number" className="form-input" min={1} max={12}
                value={form.semesters} onChange={e => setForm({ ...form, semesters: +e.target.value })} />
              {errors.semesters && <span style={{ color:'#f43f5e', fontSize:12 }}>{errors.semesters}</span>}
            </div>
            {/* Subjects */}
            <div className="form-group">
              <label className="form-label">No. of Subjects</label>
              <input type="number" className="form-input" min={0}
                value={form.subjects} onChange={e => setForm({ ...form, subjects: +e.target.value })} />
            </div>
          </div>

          {/* Status */}
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-select" value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}>
              <option>Active</option>
              <option>Draft</option>
              <option>Archived</option>
            </select>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <CheckCircle size={16} />
            {mode === 'add' ? 'Add Course' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── Delete Confirm ─────────────────────────────────── */
const DeleteConfirm = ({ course, onClose, onDelete }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
      <div className="modal-header">
        <h3>🗑️ Delete Course</h3>
        <button className="btn-icon" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <p className="text-slate-500">
          Are you sure you want to delete <strong style={{ color:'#0f172a' }}>{course.name}</strong>?
          This will also remove all associated materials. This action cannot be undone.
        </p>
      </div>
      <div className="modal-footer">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn" style={{ background:'#f43f5e', color:'white' }} onClick={() => onDelete(course.id)}>
          Delete Course
        </button>
      </div>
    </div>
  </div>
);

/* ── Main Component ─────────────────────────────────── */
const CourseManagement = () => {
  const [courses, setCourses]       = useState(INITIAL_COURSES);
  const [search, setSearch]         = useState('');
  const [filterCat, setFilterCat]   = useState('All');
  const [modal, setModal]           = useState(null);   // {mode:'add'} | {mode:'edit', data}
  const [deleteItem, setDeleteItem] = useState(null);
  const [toast, setToast]           = useState(null);
  const [editTarget, setEditTarget] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  /* Filter + search */
  const filtered = courses.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
                        c.category.toLowerCase().includes(search.toLowerCase());
    const matchCat    = filterCat === 'All' || c.category === filterCat;
    return matchSearch && matchCat;
  });

  /* Handlers */
  const handleAdd = (form) => {
    const newCourse = { ...form, id: Date.now(), students: 0 };
    setCourses(prev => [newCourse, ...prev]);
    setModal(null);
    showToast(`Course "${form.name}" added successfully!`);
  };

  const handleEdit = (form) => {
    setCourses(prev => prev.map(c => c.id === editTarget.id ? { ...editTarget, ...form } : c));
    setModal(null);
    setEditTarget(null);
    showToast(`Course "${form.name}" updated successfully!`);
  };

  const handleDelete = (id) => {
    const name = courses.find(c => c.id === id)?.name;
    setCourses(prev => prev.filter(c => c.id !== id));
    setDeleteItem(null);
    showToast(`Course "${name}" deleted.`, 'error');
  };

  const openEdit = (course) => {
    setEditTarget(course);
    setModal({ mode: 'edit', data: course });
  };

  const statusBadge = (s) => {
    if (s === 'Active')   return <span className="badge badge-green">● Active</span>;
    if (s === 'Draft')    return <span className="badge badge-amber">● Draft</span>;
    if (s === 'Archived') return <span className="badge badge-rose">● Archived</span>;
  };

  const catBadge = (cat) => {
    const map = {
      'Graduation':      'badge-blue',
      'Post Graduation': 'badge-purple',
      'Programming':     'badge-green',
      'Exam Prep':       'badge-amber',
    };
    return <span className={`badge ${map[cat] || 'badge-blue'}`}>{cat}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Manage Courses</h1>
          <p>Add, edit, or remove courses from the platform. ({courses.length} total)</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ mode: 'add' })}>
          <Plus size={18} /> Add New Course
        </button>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <div className="table-header">
          {/* Search */}
          <div className="search-box">
            <Search size={16} />
            <input placeholder="Search by name or category..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {/* Category filters */}
          <div className="filter-tabs">
            {FILTER_CATS.map(cat => (
              <button key={cat}
                className={`filter-tab ${filterCat === cat ? 'active' : ''}`}
                onClick={() => setFilterCat(cat)}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: '60px 20px', textAlign:'center', color:'#94a3b8' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <p style={{ fontWeight:600 }}>No courses found</p>
            <p style={{ fontSize:13, marginTop:4 }}>Try changing your search or filter.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Course Name</th>
                <th>Category</th>
                <th>Semesters</th>
                <th>Subjects</th>
                <th>Students</th>
                <th>Status</th>
                <th style={{ textAlign:'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((course, i) => (
                <tr key={course.id}>
                  <td style={{ color:'#94a3b8', fontWeight:600 }}>{i + 1}</td>
                  <td>
                    <div style={{ fontWeight:700, color:'#0f172a' }}>{course.name}</div>
                  </td>
                  <td>{catBadge(course.category)}</td>
                  <td style={{ fontWeight:600 }}>{course.semesters} Sem</td>
                  <td style={{ fontWeight:600 }}>{course.subjects}</td>
                  <td style={{ fontWeight:600 }}>{(course.students || 0).toLocaleString()}</td>
                  <td>{statusBadge(course.status)}</td>
                  <td>
                    <div style={{ display:'flex', justifyContent:'flex-end', gap:6 }}>
                      <button className="btn-icon edit" title="Edit"  onClick={() => openEdit(course)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="btn-icon danger" title="Delete" onClick={() => setDeleteItem(course)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Table footer */}
        <div style={{ padding:'12px 20px', borderTop:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:13, color:'#94a3b8' }}>
            Showing {filtered.length} of {courses.length} courses
          </span>
          <div style={{ display:'flex', gap:6 }}>
            <span className="badge badge-green" style={{ fontSize:12 }}>
              {courses.filter(c=>c.status==='Active').length} Active
            </span>
            <span className="badge badge-amber" style={{ fontSize:12 }}>
              {courses.filter(c=>c.status==='Draft').length} Draft
            </span>
          </div>
        </div>
      </div>

      {/* Modals */}
      {modal?.mode === 'add' && (
        <CourseModal mode="add" data={BLANK_FORM} onClose={() => setModal(null)} onSave={handleAdd} />
      )}
      {modal?.mode === 'edit' && editTarget && (
        <CourseModal mode="edit" data={editTarget} onClose={() => { setModal(null); setEditTarget(null); }} onSave={handleEdit} />
      )}
      {deleteItem && (
        <DeleteConfirm course={deleteItem} onClose={() => setDeleteItem(null)} onDelete={handleDelete} />
      )}

      {/* Toast */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default CourseManagement;
