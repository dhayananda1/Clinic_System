
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientList from './components/PatientList';
import AIAssistant from './components/AIAssistant';
import { 
  Bell, 
  Search, 
  User as UserIcon,
  Calendar,
  CreditCard
} from 'lucide-react';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <PatientList />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'appointments':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                <Calendar size={40} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Appointment Management</h2>
              <p className="text-gray-500 max-w-sm">Manage clinic schedules and booking requests efficiently.</p>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg">View Full Calendar</button>
            </div>
          </div>
        );
      case 'billing':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CreditCard size={40} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Billing & Invoicing</h2>
              <p className="text-gray-500 max-w-sm">Process payments, generate invoices, and track clinic revenue.</p>
              <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg">Open Billing Dashboard</button>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar 
        currentTab={currentTab} 
        setTab={setCurrentTab} 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between z-10">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search patients, records, or help..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg border-transparent focus:bg-white focus:border-indigo-500 focus:ring-0 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full relative transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">Dr. Miller</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30">
                <UserIcon size={20} />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
