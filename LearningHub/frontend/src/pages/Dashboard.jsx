import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Code, GraduationCap, Star, Search, Filter, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { name: 'All', icon: <Star size={18} /> },
    { name: 'Graduation', icon: <GraduationCap size={18} /> },
    { name: 'Post Graduation', icon: <Book size={18} /> },
    { name: 'Programming', icon: <Code size={18} /> },
    { name: 'Skills', icon: <Star size={18} /> }
  ];

  const courses = [
    { id: 'bba', title: 'BBA', category: 'Graduation', duration: '3 Years', subjects: '24 Subjects', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=80' },
    { id: 'bca', title: 'BCA', category: 'Graduation', duration: '3 Years', subjects: '30 Subjects', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80' },
    { id: 'mba', title: 'MBA', category: 'Post Graduation', duration: '2 Years', subjects: '16 Subjects', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80' },
    { id: 'python', title: 'Python Mastery', category: 'Programming', duration: '6 Months', subjects: '12 Chapters', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80' },
    { id: 'java', title: 'Java Programming', category: 'Programming', duration: '8 Months', subjects: '15 Chapters', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80' },
    { id: 'marketing', title: 'Digital Marketing', category: 'Skills', duration: '4 Months', subjects: '8 Chapters', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80' },
  ];

  const filteredCourses = activeCategory === 'All' 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  return (
    <div className="py-10 px-4 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your Learning Hub</h1>
        <p className="text-gray-500">Choose a course to start your learning journey today.</p>
      </header>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for courses, subjects, or notes..." 
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition whitespace-nowrap ${
                activeCategory === cat.name 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-slate-700 hover:bg-gray-50'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 group hover:shadow-xl transition-all duration-300"
          >
            <div className="relative h-48 overflow-hidden">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-blue-600 uppercase tracking-wider shadow-sm">
                {course.category}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span>{course.duration}</span>
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                <span>{course.subjects}</span>
              </div>
              <Link 
                to={`/course/${course.id}`}
                className="w-full py-3 bg-gray-50 dark:bg-slate-900 text-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition group/btn"
              >
                View Course <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
