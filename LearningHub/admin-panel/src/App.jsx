import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/AdminDashboard';
import CourseManagement from './pages/CourseManagement';
import UploadSection from './pages/UploadSection';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'courses': return <CourseManagement />;
      case 'upload': return <UploadSection />;
      case 'users': return (
        <div className="p-12 text-center bg-white rounded-3xl border">
          <h2 className="text-2xl font-bold mb-4">User Management</h2>
          <p className="text-slate-500">Feature coming soon...</p>
        </div>
      );
      case 'analysis': return <AdminDashboard />; // Reuse dashboard for now
      default: return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow ml-64 p-10 min-h-screen">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
