import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, FileText, Download, Eye, Search } from 'lucide-react';

const SubjectPage = () => {
  const { id, semId, subId } = useParams();
  
  // Mock data for Chapters
  const chapters = [
    { id: 1, title: 'Introduction to Marketing', pages: 12, size: '2.4 MB' },
    { id: 2, title: 'Consumer Behavior Analytics', pages: 18, size: '3.1 MB' },
    { id: 3, title: 'Product Life Cycle & Strategy', pages: 15, size: '2.8 MB' },
    { id: 4, title: 'Digital Marketing Channels', pages: 22, size: '4.5 MB' },
    { id: 5, title: 'Market Research Techniques', pages: 20, size: '3.9 MB' }
  ];

  return (
    <div className="py-10 px-4 max-w-5xl mx-auto">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
        <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
        <ChevronRight size={14} />
        <Link to={`/course/${id}`} className="hover:text-blue-600">{id.toUpperCase()}</Link>
        <ChevronRight size={14} />
        <Link to={`/course/${id}/semester/${semId}`} className="hover:text-blue-600">Sem {semId}</Link>
        <ChevronRight size={14} />
        <span className="font-bold text-gray-900 dark:text-white uppercase">{subId}</span>
      </nav>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 uppercase">{subId.replace('-', ' ')}</h1>
          <p className="text-gray-500">Access premium study notes and PDF materials.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search chapters..." 
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        {chapters.map((chapter, i) => (
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col sm:flex-row items-center justify-between p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 hover:border-blue-500 transition-all group"
          >
            <div className="flex items-center gap-6 w-full sm:w-auto mb-4 sm:mb-0">
              <div className="w-12 h-12 bg-blue-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-blue-600">
                <FileText size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg group-hover:text-blue-600 transition">Chapter {chapter.id}: {chapter.title}</h3>
                <p className="text-sm text-gray-500">{chapter.pages} Pages • {chapter.size}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-gray-50 dark:bg-slate-900 text-gray-700 dark:text-gray-300 rounded-xl font-bold hover:bg-gray-100 transition">
                <Eye size={18} /> View
              </button>
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                <Download size={18} /> Download
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SubjectPage;
