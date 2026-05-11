import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Code, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-wide uppercase">Start Your Learning Journey</span>
            <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
              Master Your Future with <span className="text-blue-600">Learning Hub</span>
            </h1>
            <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto md:mx-0">
              Your all-in-one destination for Graduation, Post Graduation, and Professional courses. Get expert notes, video tutorials, and exam prep material.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/signup" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                Join Now Free <Rocket size={20} />
              </Link>
              <Link to="/courses" className="px-8 py-4 border-2 border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
                Explore Courses <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white/10">
               <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Students learning" className="w-full h-auto" />
            </div>
            {/* Decorative Blobs */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Banner Scroll */}
      <section className="bg-blue-600 py-12 text-white overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap gap-20 items-center text-2xl font-bold italic opacity-80">
          <span>GRADUATION COURSES</span>
          <span>•</span>
          <span>POST GRADUATION</span>
          <span>•</span>
          <span>PROGRAMMING LANGUAGES</span>
          <span>•</span>
          <span>CERTIFIED SKILLS</span>
          <span>•</span>
          <span>UPSC NOTES</span>
          <span>•</span>
          <span>MBA PREP</span>
          <span>•</span>
          <span>TECH TUTORIALS</span>
        </div>
      </section>

      {/* Feature Categories */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Comprehensive Study Material</h2>
            <p className="text-gray-500 mt-4">Everything you need to excel in your academic and professional career.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Graduation', icon: <GraduationCap className="text-blue-500" />, desc: 'Notes and material for BBA, BCA, B.Com, B.Sc & more.' },
              { title: 'Post Graduation', icon: <BookOpen className="text-purple-500" />, desc: 'Advanced resources for MBA, MCA, M.Com and specialized courses.' },
              { title: 'Programming', icon: <Code className="text-emerald-500" />, desc: 'Learn Java, Python, C++, Web Dev from scratch.' },
              { title: 'Exam Prep', icon: <Rocket className="text-orange-500" />, desc: 'Previous year papers, mock tests and strategy guides.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700"
              >
                <div className="w-14 h-14 bg-gray-50 dark:bg-slate-700 rounded-xl flex items-center justify-center mb-6 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advertisement / CTA */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-12 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to start your journey?</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Sign up now to access thousands of free notes, video lectures, and career guidance from industry experts.</p>
            <Link to="/signup" className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition inline-block">Create Account</Link>
          </div>
          {/* Abstract pattern bg */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 border-8 border-white rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 border-8 border-white rounded-full -ml-48 -mb-48"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
