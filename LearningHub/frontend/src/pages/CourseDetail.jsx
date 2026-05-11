import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Layout, Calendar, Users, Award } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams();
  
  // Mock data for BBA
  const courseData = {
    title: id.toUpperCase(),
    description: "The Bachelor of Business Administration (BBA) is a professional undergraduate degree in Business Management. It provides students with a solid foundation in business principles and management practices.",
    semesters: [
      { id: 1, title: 'Semester 1', subjects: 5 },
      { id: 2, title: 'Semester 2', subjects: 4 },
      { id: 3, title: 'Semester 3', subjects: 6 },
      { id: 4, title: 'Semester 4', subjects: 5 },
      { id: 5, title: 'Semester 5', subjects: 4 },
      { id: 6, title: 'Semester 6', subjects: 4 },
    ]
  };

  return (
    <div className="py-10 px-4 max-w-5xl mx-auto">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
        <ChevronRight size={14} />
        <span className="font-bold text-gray-900 dark:text-white">{courseData.title}</span>
      </nav>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 mb-12 shadow-sm border border-gray-100 dark:border-slate-700">
        <h1 className="text-4xl font-bold mb-6">{courseData.title} Program</h1>
        <p className="text-gray-500 text-lg leading-relaxed mb-8">{courseData.description}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl">
            <Layout className="text-blue-500 mb-2" />
            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Format</span>
            <span className="font-bold">Semester Wise</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl">
            <Calendar className="text-purple-500 mb-2" />
            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Duration</span>
            <span className="font-bold">3 Years</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl">
            <Users className="text-emerald-500 mb-2" />
            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Students</span>
            <span className="font-bold">12k+ Active</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl">
            <Award className="text-orange-500 mb-2" />
            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Level</span>
            <span className="font-bold">Graduation</span>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-8">Select Your Semester</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courseData.semesters.map((sem, i) => (
          <motion.div
            key={sem.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link 
              to={`/course/${id}/semester/${sem.id}`}
              className="flex items-center justify-between p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 hover:border-blue-500 hover:shadow-lg transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition">
                  {sem.id}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{sem.title}</h3>
                  <p className="text-sm text-gray-500">{sem.subjects} Core Subjects</p>
                </div>
              </div>
              <ChevronRight className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetail;
