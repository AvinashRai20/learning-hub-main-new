import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, X, AlertTriangle, Eye, Trash2 } from 'lucide-react';

const COURSES    = ['BBA', 'BCA', 'MBA', 'MCA', 'B.Com', 'Python', 'Java', 'UPSC Prep'];
const SEMESTERS  = ['Semester 1','Semester 2','Semester 3','Semester 4','Semester 5','Semester 6'];
const TYPES      = ['Notes (PDF)', 'Question Paper', 'Syllabus', 'Assignment', 'Video Link', 'Reference Book'];

const Toast = ({ msg, type, onClose }) => (
  <div className={`toast ${type}`}>
    {type === 'success' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
    {msg}
    <button onClick={onClose} style={{ background:'none', border:'none', color:'inherit', cursor:'pointer', marginLeft:8 }}>
      <X size={16} />
    </button>
  </div>
);

const INIT_MATERIALS = [
  { id: 1, subject:'Marketing Management', course:'BBA', semester:'Semester 3', type:'Notes (PDF)', size:'2.4 MB', date:'2026-05-10' },
  { id: 2, subject:'Data Structures',      course:'BCA', semester:'Semester 2', type:'Notes (PDF)', size:'1.8 MB', date:'2026-05-08' },
  { id: 3, subject:'Financial Management', course:'MBA', semester:'Semester 1', type:'Question Paper', size:'0.9 MB', date:'2026-05-05' },
];

const UploadSection = () => {
  const [dragActive, setDragActive]   = useState(false);
  const [file, setFile]               = useState(null);
  const [course, setCourse]           = useState('');
  const [semester, setSemester]       = useState('');
  const [subject, setSubject]         = useState('');
  const [type, setType]               = useState('Notes (PDF)');
  const [videoUrl, setVideoUrl]       = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading]         = useState(false);
  const [errors, setErrors]           = useState({});
  const [toast, setToast]             = useState(null);
  const [materials, setMaterials]     = useState(INIT_MATERIALS);
  const fileRef = useRef(null);

  const showToast = (msg, t = 'success') => {
    setToast({ msg, type: t });
    setTimeout(() => setToast(null), 3500);
  };

  /* Drag handlers */
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) validateAndSetFile(dropped);
  };
  const validateAndSetFile = (f) => {
    const allowed = ['application/pdf','image/png','image/jpeg','video/mp4'];
    if (!allowed.includes(f.type) && f.size > 50 * 1024 * 1024) {
      showToast('Only PDF, image, or MP4 files up to 50MB allowed.', 'error');
      return;
    }
    setFile(f);
  };

  /* Form validation */
  const validate = () => {
    const e = {};
    if (!course)          e.course   = 'Select a course';
    if (!semester)        e.semester = 'Select a semester';
    if (!subject.trim())  e.subject  = 'Enter subject name';
    if (type !== 'Video Link' && !file) e.file = 'Please upload a file';
    if (type === 'Video Link' && !videoUrl.trim()) e.videoUrl = 'Enter video URL';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* Publish */
  const handlePublish = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      const newMat = {
        id: Date.now(),
        subject, course, semester, type,
        size: file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : 'N/A',
        date: new Date().toISOString().slice(0, 10),
      };
      setMaterials(prev => [newMat, ...prev]);
      /* Reset */
      setCourse(''); setSemester(''); setSubject('');
      setType('Notes (PDF)'); setFile(null); setVideoUrl('');
      setDescription(''); setErrors({});
      setLoading(false);
      showToast('Material published successfully! 🎉');
    }, 1800);
  };

  const handleDelete = (id) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
    showToast('Material removed.', 'error');
  };

  const typeBadge = (t) => {
    const map = {
      'Notes (PDF)':    'badge-blue',
      'Question Paper': 'badge-purple',
      'Syllabus':       'badge-green',
      'Assignment':     'badge-amber',
      'Video Link':     'badge-rose',
      'Reference Book': 'badge-blue',
    };
    return <span className={`badge ${map[t] || 'badge-blue'}`}>{t}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Upload Study Material</h1>
          <p>Upload notes, PDFs, question papers, and video links for students.</p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems:'start' }}>

        {/* ── Upload Form ──────────────────────────────────── */}
        <div className="card space-y-4">
          <h3 style={{ marginBottom: 4 }}>📄 Upload New Material</h3>
          <p className="text-slate-500 text-sm">Fill in the details and attach your file.</p>

          {/* Course + Semester */}
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Course *</label>
              <select className="form-select" value={course} onChange={e => setCourse(e.target.value)}>
                <option value="">Select course...</option>
                {COURSES.map(c => <option key={c}>{c}</option>)}
              </select>
              {errors.course && <span style={{ color:'#f43f5e', fontSize:12 }}>{errors.course}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Semester *</label>
              <select className="form-select" value={semester} onChange={e => setSemester(e.target.value)}>
                <option value="">Select...</option>
                {SEMESTERS.map(s => <option key={s}>{s}</option>)}
              </select>
              {errors.semester && <span style={{ color:'#f43f5e', fontSize:12 }}>{errors.semester}</span>}
            </div>
          </div>

          {/* Subject + Type */}
          <div className="form-group">
            <label className="form-label">Subject Name *</label>
            <input className="form-input" placeholder="e.g. Marketing Management"
              value={subject} onChange={e => setSubject(e.target.value)} />
            {errors.subject && <span style={{ color:'#f43f5e', fontSize:12 }}>{errors.subject}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Material Type</label>
            <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
              {TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          {/* Video URL */}
          {type === 'Video Link' ? (
            <div className="form-group">
              <label className="form-label">Video URL *</label>
              <input className="form-input" placeholder="https://youtube.com/..."
                value={videoUrl} onChange={e => setVideoUrl(e.target.value)} />
              {errors.videoUrl && <span style={{ color:'#f43f5e', fontSize:12 }}>{errors.videoUrl}</span>}
            </div>
          ) : (
            /* Dropzone */
            <div>
              <label className="form-label" style={{ marginBottom:8, display:'block' }}>Upload File *</label>
              <div
                className={`dropzone ${dragActive ? 'active' : ''}`}
                onDragEnter={handleDrag} onDragLeave={handleDrag}
                onDragOver={handleDrag}  onDrop={handleDrop}
                onClick={() => !file && fileRef.current?.click()}
              >
                <input ref={fileRef} type="file" accept=".pdf,.png,.jpg,.mp4"
                  style={{ display:'none' }} onChange={e => validateAndSetFile(e.target.files[0])} />

                {file ? (
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
                    <div style={{
                      width:56, height:56, background:'#d1fae5', borderRadius:14,
                      display:'flex', alignItems:'center', justifyContent:'center', marginBottom:12
                    }}>
                      <FileText size={28} style={{ color:'#059669' }} />
                    </div>
                    <p className="font-bold" style={{ fontSize:15 }}>{file.name}</p>
                    <p className="text-slate-500 text-sm">{(file.size/1024/1024).toFixed(2)} MB</p>
                    <button onClick={e => { e.stopPropagation(); setFile(null); }}
                      style={{ marginTop:10, background:'none', border:'none', color:'#f43f5e', cursor:'pointer', fontWeight:600, fontSize:13 }}>
                      ✕ Remove file
                    </button>
                  </div>
                ) : (
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
                    <div style={{ width:56, height:56, background:'#dbeafe', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <Upload size={26} style={{ color:'#2563eb' }} />
                    </div>
                    <p className="font-bold" style={{ fontSize:15 }}>Drag & drop your file here</p>
                    <p className="text-slate-500 text-sm">PDF, Image, or MP4 — max 50 MB</p>
                    <button className="btn btn-ghost btn-sm" style={{ marginTop:4 }}>Browse Files</button>
                  </div>
                )}
              </div>
              {errors.file && <span style={{ color:'#f43f5e', fontSize:12, marginTop:4, display:'block' }}>{errors.file}</span>}
            </div>
          )}

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description (optional)</label>
            <textarea className="form-textarea" placeholder="Brief description of the material..."
              value={description} onChange={e => setDescription(e.target.value)} style={{ minHeight:80 }} />
          </div>

          {/* Publish button */}
          <button className="btn btn-primary w-full" style={{ justifyContent:'center', padding:'13px' }}
            onClick={handlePublish} disabled={loading}>
            {loading ? (
              <>
                <span style={{ display:'inline-block', width:16, height:16, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'white', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} />
                Publishing...
              </>
            ) : (
              <><CheckCircle size={18} /> Publish Material</>
            )}
          </button>
        </div>

        {/* ── Upload Tips ──────────────────────────────────── */}
        <div className="space-y-4">
          <div className="card">
            <h3 style={{ marginBottom:16, fontSize:16 }}>💡 Upload Guidelines</h3>
            {[
              { icon:'📄', tip:'PDFs must be text-selectable, not scanned images.' },
              { icon:'📏', tip:'Keep file size under 50MB for faster student access.' },
              { icon:'📝', tip:'Use clear subject names so students can find material easily.' },
              { icon:'✅', tip:'Review content before publishing to avoid errors.' },
              { icon:'🔗', tip:'For videos, use YouTube or Google Drive links for reliability.' },
            ].map((g,i) => (
              <div key={i} style={{ display:'flex', gap:12, marginBottom:14 }}>
                <span style={{ fontSize:18, flexShrink:0 }}>{g.icon}</span>
                <span className="text-sm text-slate-500">{g.tip}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ background:'linear-gradient(135deg,#eff6ff,#f3e8ff)', border:'1px solid #dbeafe' }}>
            <div style={{ fontSize:28, marginBottom:8 }}>📊</div>
            <h4 style={{ fontSize:15, marginBottom:4 }}>Storage Status</h4>
            <p className="text-sm text-slate-500" style={{ marginBottom:16 }}>12.4 GB of 50 GB used</p>
            <div style={{ height:8, background:'#e2e8f0', borderRadius:99, overflow:'hidden' }}>
              <div style={{ width:'24.8%', height:'100%', background:'linear-gradient(90deg,#3b82f6,#a855f7)', borderRadius:99 }} />
            </div>
            <p className="text-xs text-slate-500" style={{ marginTop:8 }}>24.8% used</p>
          </div>
        </div>
      </div>

      {/* ── Published Materials Table ─────────────────────── */}
      <div className="table-wrapper">
        <div className="table-header">
          <div>
            <h3 style={{ fontSize:16 }}>Published Materials</h3>
            <p className="text-sm text-slate-500" style={{ marginTop:2 }}>{materials.length} items uploaded</p>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Course</th>
              <th>Semester</th>
              <th>Type</th>
              <th>Size</th>
              <th>Date</th>
              <th style={{ textAlign:'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {materials.map(m => (
              <tr key={m.id}>
                <td className="font-bold" style={{ color:'#0f172a' }}>{m.subject}</td>
                <td>{m.course}</td>
                <td className="text-sm text-slate-500">{m.semester}</td>
                <td>{typeBadge(m.type)}</td>
                <td className="text-sm text-slate-500">{m.size}</td>
                <td className="text-sm text-slate-500">{m.date}</td>
                <td>
                  <div style={{ display:'flex', justifyContent:'flex-end', gap:6 }}>
                    <button className="btn-icon edit" title="Preview"><Eye size={16} /></button>
                    <button className="btn-icon danger" title="Delete" onClick={() => handleDelete(m.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      <style>{`@keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
};

export default UploadSection;
