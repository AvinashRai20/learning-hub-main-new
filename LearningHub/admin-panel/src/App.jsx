import React, { useState } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/AdminDashboard';
import CourseManagement from './pages/CourseManagement';
import UploadSection from './pages/UploadSection';
import UserManagement from './pages/UserManagement';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'courses':   return <CourseManagement />;
      case 'upload':    return <UploadSection />;
      case 'users':     return <UserManagement />;
      case 'analysis':  return <AdminDashboard />;
      default:          return <AdminDashboard />;
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="admin-main">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
