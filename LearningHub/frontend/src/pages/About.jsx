import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BookOpen, GraduationCap, Code, Rocket, Users, Target,
  CheckCircle, Star, Heart, Zap, Award, TrendingUp,
  UserPlus, Search, Play, FileText, ArrowRight, Lightbulb,
  Clock, Shield, Globe, ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

/* ─── Animated Counter ─────────────────────────────────────── */
const Counter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ─── Section Fade Wrapper ──────────────────────────────────── */
const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const variants = {
    hidden: { opacity: 0, y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0, x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0 },
    visible: { opacity: 1, y: 0, x: 0 }
  };
  return (
    <motion.div ref={ref} variants={variants} initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
};

/* ─── MAIN COMPONENT ────────────────────────────────────────── */
const About = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark' || theme === 'mix';

  const bg = isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900';
  const cardBg = isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100';
  const mutedText = isDark ? 'text-slate-400' : 'text-gray-500';
  const sectionAlt = isDark ? 'bg-slate-800/60' : 'bg-gray-50';

  /* HOW TO USE STEPS */
  const steps = [
    {
      step: '01', icon: <UserPlus size={28} className="text-blue-500" />,
      title: 'Create a Free Account',
      desc: 'Click "Sign Up" and register with your name, email and password. It\'s completely free — no credit card needed!',
      color: 'from-blue-500 to-blue-600'
    },
    {
      step: '02', icon: <Search size={28} className="text-purple-500" />,
      title: 'Browse or Search Courses',
      desc: 'Use the search bar or browse by category — Graduation, Post Graduation, Programming, or Exam Prep.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      step: '03', icon: <BookOpen size={28} className="text-emerald-500" />,
      title: 'Select Your Subject',
      desc: 'Pick your course → choose your semester → select the subject you want to study.',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      step: '04', icon: <FileText size={28} className="text-orange-500" />,
      title: 'Access Study Material',
      desc: 'Read notes online, download PDFs, watch video lectures and attempt mock tests — all in one place.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      step: '05', icon: <Play size={28} className="text-pink-500" />,
      title: 'Watch Video Lectures',
      desc: 'Visual learner? Our curated video lessons make complex topics simple. Pause, rewind, rewatch anytime.',
      color: 'from-pink-500 to-pink-600'
    },
    {
      step: '06', icon: <TrendingUp size={28} className="text-indigo-500" />,
      title: 'Track Your Progress',
      desc: 'Your dashboard shows completed material, bookmarked content and exam readiness at a glance.',
      color: 'from-indigo-500 to-indigo-600'
    },
  ];

  /* MOTIVATION QUOTES */
  const quotes = [
    { quote: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela", emoji: "🌍" },
    { quote: "The beautiful thing about learning is that nobody can take it away from you.", author: "B.B. King", emoji: "📚" },
    { quote: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin", emoji: "💡" },
    { quote: "The expert in anything was once a beginner. Keep going!", author: "Helen Hayes", emoji: "🚀" },
    { quote: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier", emoji: "⭐" },
    { quote: "The more that you read, the more things you will know.", author: "Dr. Seuss", emoji: "🎓" },
  ];

  /* TEAM */
  const team = [
    { name: 'Avinash Rai', role: 'Founder & Developer', emoji: '👨‍💻', desc: 'Built Learning Hub to make quality education accessible to every student.' },
    { name: 'Content Team', role: 'Subject Matter Experts', emoji: '📖', desc: 'Experienced educators creating accurate, exam-ready notes and materials.' },
    { name: 'Design Team', role: 'UI/UX Designers', emoji: '🎨', desc: 'Crafting a seamless learning experience with beautiful interfaces.' },
    { name: 'Support Team', role: 'Student Success', emoji: '🤝', desc: 'Always here to help you navigate your learning journey smoothly.' },
  ];

  /* FEATURES / VALUES */
  const features = [
    { icon: <BookOpen size={24} />, title: 'Curated Notes', desc: 'Hand-picked, exam-focused notes for every subject.', color: 'text-blue-500', bg: isDark ? 'bg-blue-500/10' : 'bg-blue-50' },
    { icon: <Shield size={24} />, title: '100% Free', desc: 'All core content is free. No hidden paywalls.', color: 'text-emerald-500', bg: isDark ? 'bg-emerald-500/10' : 'bg-emerald-50' },
    { icon: <Clock size={24} />, title: 'Learn Anytime', desc: 'Study at your own pace, on any device.', color: 'text-purple-500', bg: isDark ? 'bg-purple-500/10' : 'bg-purple-50' },
    { icon: <Globe size={24} />, title: 'All Courses', desc: 'Graduation, PG, Programming, Competitive Exams.', color: 'text-orange-500', bg: isDark ? 'bg-orange-500/10' : 'bg-orange-50' },
    { icon: <Zap size={24} />, title: 'Fast Access', desc: 'Instant access — no long downloads required.', color: 'text-yellow-500', bg: isDark ? 'bg-yellow-500/10' : 'bg-yellow-50' },
    { icon: <Award size={24} />, title: 'Expert Content', desc: 'Created and reviewed by subject matter experts.', color: 'text-pink-500', bg: isDark ? 'bg-pink-500/10' : 'bg-pink-50' },
  ];

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative py-24 px-4 overflow-hidden">
        {/* Decorative gradient blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full opacity-10 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <FadeIn>
            <span className="inline-block px-5 py-2 rounded-full bg-blue-600/10 text-blue-500 text-sm font-bold tracking-widest uppercase border border-blue-500/20 mb-6">
              About Learning Hub
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              We Believe Every Student{' '}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Deserves to Succeed
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className={`text-xl ${mutedText} max-w-3xl mx-auto leading-relaxed mb-10`}>
              Learning Hub is India's student-first educational platform — built to give every learner
              access to quality notes, video tutorials, exam prep, and guidance — completely free.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/signup" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-500/25 flex items-center gap-2">
                Join Free <Rocket size={20} />
              </Link>
              <a href="#how-to-use" className="px-8 py-4 border-2 border-gray-200 dark:border-slate-600 rounded-xl font-bold text-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition flex items-center gap-2">
                How It Works <ChevronDown size={20} />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Students Enrolled', value: 50000, suffix: '+' },
            { label: 'Study Materials', value: 5000, suffix: '+' },
            { label: 'Courses Available', value: 120, suffix: '+' },
            { label: 'Expert Educators', value: 200, suffix: '+' },
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-6">
                <div className="text-4xl md:text-5xl font-extrabold mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-blue-100 font-medium">{stat.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── MISSION & STORY ──────────────────────────────────── */}
      <section className={`py-24 px-4 ${sectionAlt}`}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div>
              <span className="text-blue-500 font-bold uppercase tracking-widest text-sm">Our Story</span>
              <h2 className="text-4xl font-extrabold mt-3 mb-6 leading-tight">Built by a Student, For Students</h2>
              <p className={`${mutedText} text-lg leading-relaxed mb-5`}>
                Learning Hub was born out of a simple frustration — quality study material was either too expensive
                or too scattered across the internet. So we built one place that has everything.
              </p>
              <p className={`${mutedText} text-lg leading-relaxed mb-8`}>
                From BCA to MBA, from Python programming to UPSC preparation — we cover it all with
                structured notes, video lectures, and past exam papers, curated by subject experts.
              </p>
              <div className="space-y-3">
                {['Free for every student, always', 'Curriculum-aligned content', 'Updated regularly by experts', 'Mobile-friendly & fast'].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-emerald-500 flex-shrink-0" />
                    <span className="font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.15}>
            <div className="grid grid-cols-2 gap-5">
              {features.map((f, i) => (
                <motion.div key={i} whileHover={{ y: -6 }} className={`p-5 rounded-2xl border ${cardBg} shadow-sm`}>
                  <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                    {f.icon}
                  </div>
                  <h4 className="font-bold mb-1">{f.title}</h4>
                  <p className={`text-sm ${mutedText}`}>{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── HOW TO USE ───────────────────────────────────────── */}
      <section id="how-to-use" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="text-blue-500 font-bold uppercase tracking-widest text-sm">Step-by-Step</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-3 mb-5">
                How to Use Learning Hub
              </h2>
              <p className={`${mutedText} text-lg max-w-2xl mx-auto`}>
                Getting started is simple. Follow these 6 easy steps to make the most of your learning journey.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
                  className={`relative p-8 rounded-2xl border ${cardBg} shadow-sm overflow-hidden`}
                >
                  {/* Step Number Background */}
                  <span className="absolute top-4 right-4 text-7xl font-extrabold opacity-5 select-none leading-none">
                    {s.step}
                  </span>
                  {/* Step Pill */}
                  <span className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${s.color} text-white text-xs font-bold mb-5`}>
                    STEP {s.step}
                  </span>
                  <div className="mb-4">{s.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className={`${mutedText} leading-relaxed`}>{s.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {/* Quick Tips Box */}
          <FadeIn delay={0.2}>
            <div className={`mt-14 p-8 rounded-3xl border ${cardBg} shadow-sm`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                  <Lightbulb className="text-yellow-500" size={22} />
                </div>
                <h3 className="text-xl font-bold">💡 Pro Tips for Students</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { tip: 'Use the search bar to instantly find any topic or subject.' },
                  { tip: 'Bookmark important notes to find them quickly later.' },
                  { tip: 'Watch video lectures before reading notes for better understanding.' },
                  { tip: 'Attempt mock tests after each chapter to test yourself.' },
                ].map((t, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Star size={16} className="text-yellow-400 flex-shrink-0 mt-1" />
                    <p className={`text-sm ${mutedText}`}>{t.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── MOTIVATION ───────────────────────────────────────── */}
      <section className={`py-24 px-4 ${sectionAlt}`}>
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="text-pink-500 font-bold uppercase tracking-widest text-sm">Stay Inspired</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-3 mb-5">
                Words That Fuel Your Journey 🔥
              </h2>
              <p className={`${mutedText} text-lg max-w-xl mx-auto`}>
                On hard days, remember why you started. These words carry the wisdom of the greatest minds.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quotes.map((q, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className={`relative p-8 rounded-2xl border ${cardBg} shadow-sm overflow-hidden`}
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-purple-600 rounded-l-2xl" />
                  <div className="text-4xl mb-5">{q.emoji}</div>
                  <p className={`text-lg font-medium leading-relaxed mb-6 ${mutedText} italic`}>
                    "{q.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-sm font-bold text-blue-500">{q.author}</span>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {/* Motivation Banner */}
          <FadeIn delay={0.3}>
            <div className="mt-14 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 rounded-3xl p-10 text-white text-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 border-8 border-white rounded-full -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-64 h-64 border-8 border-white rounded-full -ml-32 -mb-32" />
              </div>
              <div className="relative z-10">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
                  Your Dream Degree is One Step Away!
                </h3>
                <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                  Thousands of students are already using Learning Hub to ace their exams.
                  Don't wait — start your journey today and make your family proud!
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link to="/signup" className="px-8 py-4 bg-white text-purple-700 rounded-xl font-bold text-lg hover:bg-purple-50 transition shadow-lg">
                    Start Learning Free 🚀
                  </Link>
                  <Link to="/" className="px-8 py-4 border-2 border-white/40 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition">
                    Explore Platform
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="text-emerald-500 font-bold uppercase tracking-widest text-sm">The People</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-3 mb-5">Meet the Team</h2>
              <p className={`${mutedText} text-lg max-w-xl mx-auto`}>
                Passionate educators and developers who believe learning should be accessible to all.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className={`p-8 rounded-2xl border ${cardBg} shadow-sm text-center`}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg shadow-blue-500/25">
                    {member.emoji}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <span className="text-blue-500 text-sm font-semibold block mb-4">{member.role}</span>
                  <p className={`text-sm ${mutedText} leading-relaxed`}>{member.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────── */}
      <section className={`py-20 px-4 ${sectionAlt}`}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="text-indigo-500 font-bold uppercase tracking-widest text-sm">What Drives Us</span>
              <h2 className="text-4xl font-extrabold mt-3">Our Core Values</h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🎯', title: 'Student First', desc: 'Every decision we make is with the student in mind. Your success is our only measure of success.' },
              { icon: '🔓', title: 'Open Access', desc: 'We believe knowledge shouldn\'t be behind a paywall. Core content is free, always.' },
              { icon: '🌱', title: 'Continuous Growth', desc: 'We constantly update and expand content to keep up with the latest syllabi and industry trends.' },
            ].map((v, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className={`p-8 rounded-2xl border ${cardBg} shadow-sm text-center`}>
                  <div className="text-5xl mb-5">{v.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                  <p className={`${mutedText} leading-relaxed`}>{v.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="text-6xl mb-6">💙</div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Ready to Transform Your Learning?
            </h2>
            <p className={`${mutedText} text-xl mb-10 max-w-2xl mx-auto`}>
              Join over 50,000 students who are already learning smarter with Learning Hub.
              It's free, it's fast, and it works.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/signup" className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold text-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 flex items-center gap-3">
                Get Started Free <ArrowRight size={22} />
              </Link>
              <Link to="/login" className={`px-10 py-4 border-2 ${isDark ? 'border-slate-600 hover:bg-slate-800' : 'border-gray-200 hover:bg-gray-50'} rounded-xl font-bold text-xl transition`}>
                Already a member? Login
              </Link>
            </div>
            <div className={`mt-8 flex flex-wrap gap-6 justify-center ${mutedText} text-sm`}>
              <span className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No credit card</span>
              <span className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Free forever</span>
              <span className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Cancel anytime</span>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default About;
