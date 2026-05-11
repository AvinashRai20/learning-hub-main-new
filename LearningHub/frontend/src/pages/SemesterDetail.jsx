import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, BookOpen, Download, Eye } from 'lucide-react';

const SemesterDetail = () => {
  const { id, semId } = useParams();
  
  // Mock data for BBA Sem 2
  const semesterData = {
    title: `Semester ${semId}`,
    course: id.toUpperCase(),
    subjects: [
      { id: 'marketing', name: 'Marketing Management', chapters: 5, intro: 'Introduction to market dynamics and consumer behavior.' },
      { id: 'finance', name: 'Financial Management', chapters: 6, intro: 'Fundamentals of accounting and capital management.' },
      { id: 'hrm', name: 'Human Resource Management', chapters: 4, intro: 'Managing workforce and organizational culture.' },
      { id: 'economics', name: 'Business Economics', chapters: 5, intro: 'Micro and macro economic theories in business.' }
    ]
  };

  return (
    <div className="py-10 px-4 max-w-5xl mx-auto">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
        <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
        <ChevronRight size={14} />
        <Link to={`/course/${id}`} className="hover:text-blue-600">{semesterData.course}</Link>
        <ChevronRight size={14} />
        <span className="font-bold text-gray-900 dark:text-white">{semesterData.title}</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">{semesterData.title} Subjects</h1>
        <p className="text-gray-500">Select a subject to view chapters and download notes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {semesterData.subjects.map((sub, i) => (
          <motion.div
            key={sub.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-indigo-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-600">
                <BookOpen size={28} />
              </div>
              <span className="px-3 py-1 bg-gray-100 dark:bg-slate-900 rounded-full text-xs font-bold text-gray-500">
                {sub.chapters} Chapters
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-3">{sub.name}</h3>
            <p className="text-gray-500 mb-8 line-clamp-2">{sub.intro}</p>
            
            <Link 
              to={`/course/${id}/semester/${semId}/subject/${sub.id}`}
              className="flex items-center justify-center gap-2 w-full py-4 bg-gray-50 dark:bg-slate-900 rounded-xl font-bold text-blue-600 hover:bg-blue-600 hover:text-white transition group/btn"
            >
              Explore Subject <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SemesterDetail;
