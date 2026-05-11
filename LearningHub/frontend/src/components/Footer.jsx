import React from 'react';
import { Youtube, Twitter, Instagram, Github, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 pt-20 pb-10 border-t border-gray-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* About */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">LH</div>
            <span className="text-xl font-bold tracking-tight">LearningHub</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Leading educational platform for graduation and post-graduation notes, providing high-quality resources to help students excel.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 hover:bg-red-600 hover:text-white transition">
              <Youtube size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 hover:bg-blue-400 hover:text-white transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 hover:bg-pink-600 hover:text-white transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 hover:bg-slate-900 hover:text-white transition">
              <Github size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-500">
            <li><a href="#" className="hover:text-blue-600 transition">About Us</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Our Courses</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Study Materials</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Join as Teacher</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-gray-500">
            <li><a href="#" className="hover:text-blue-600 transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Help Center</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Cookie Policy</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Report an Issue</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold">Contact Info</h4>
          <div className="flex gap-4 items-start">
            <MapPin className="text-blue-600 flex-shrink-0 mt-1" size={20} />
            <span className="text-gray-500">123 Education Lane, Knowledge City, India</span>
          </div>
          <div className="flex gap-4 items-start">
            <Phone className="text-blue-600 flex-shrink-0 mt-1" size={20} />
            <span className="text-gray-500">+91 98765 43210</span>
          </div>
          <div className="flex gap-4 items-start">
            <Mail className="text-blue-600 flex-shrink-0 mt-1" size={20} />
            <span className="text-gray-500">support@learninghub.com</span>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-gray-100 dark:border-slate-800 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Learning Hub Platform. Made with ❤️ for Students.</p>
      </div>
    </footer>
  );
};

export default Footer;
