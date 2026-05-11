import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, FileText, Book, ChevronRight } from 'lucide-react';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  // Mock search results
  const results = [
    { type: 'Course', title: 'BBA Business Administration', path: '/course/bba' },
    { type: 'Notes', title: 'Java Chapter 1: Basics', path: '/course/java/semester/1/subject/java' },
    { type: 'Exam', title: 'UPSC 2023 Previous Year Paper', path: '/notes' },
    { type: 'Semester', title: 'BCA Semester 2', path: '/course/bca/semester/2' }
  ].filter(r => r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="py-10 px-4 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Search Results</h1>
        <p className="text-gray-500">Showing results for "{query}"</p>
      </div>

      <div className="space-y-4">
        {results.length > 0 ? results.map((result, i) => (
          <Link 
            key={i}
            to={result.path}
            className="flex items-center justify-between p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 hover:border-blue-500 transition group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 dark:bg-slate-900 rounded-lg flex items-center justify-center text-blue-600">
                {result.type === 'Course' ? <Book size={20} /> : <FileText size={20} />}
              </div>
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{result.type}</span>
                <h3 className="font-bold text-lg">{result.title}</h3>
              </div>
            </div>
            <ChevronRight className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition" />
          </Link>
        )) : (
          <div className="text-center py-20 bg-gray-50 dark:bg-slate-900 rounded-3xl border-2 border-dashed border-gray-200 dark:border-slate-800">
            <Search className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500 text-lg">No results found for "{query}"</p>
            <p className="text-gray-400 text-sm mt-2">Try searching for something else like "BBA" or "Java".</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
