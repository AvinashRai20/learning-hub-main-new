import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronRight } from 'lucide-react';

const CourseManagement = () => {
  const [courses, setCourses] = useState([
    { id: 1, name: 'BBA', category: 'Graduation', semesters: 6, status: 'Active' },
    { id: 2, name: 'BCA', category: 'Graduation', semesters: 6, status: 'Active' },
    { id: 3, name: 'MBA', category: 'Post Graduation', semesters: 4, status: 'Active' },
    { id: 4, name: 'Python', category: 'Programming', semesters: 1, status: 'Draft' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manage Courses</h1>
          <p className="text-slate-500">Add, edit or remove courses from the platform.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
          <Plus size={20} /> Add New Course
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex items-center justify-between">
          <div className="relative w-72">
            <Search className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
            <input type="text" placeholder="Search courses..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg outline-none" />
          </div>
          <div className="flex gap-2">
             <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">All</button>
             <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Graduation</button>
             <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Programming</button>
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Course Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Semesters</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-bold">{course.name}</td>
                <td className="px-6 py-4 text-slate-600">{course.category}</td>
                <td className="px-6 py-4 text-slate-600">{course.semesters} Sem</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    course.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {course.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"><Edit2 size={18} /></button>
                    <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CourseManagement;
