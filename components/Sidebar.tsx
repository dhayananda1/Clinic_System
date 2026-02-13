
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CreditCard, 
  MessageSquareText, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Stethoscope
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTab, setTab, isCollapsed, setIsCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'ai-assistant', label: 'AI Assistant', icon: MessageSquareText },
  ];

  return (
    <div className={`flex flex-col h-screen bg-indigo-950 text-white transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-6 flex items-center gap-3 border-b border-indigo-900/50">
        <div className="bg-indigo-500 p-2 rounded-lg">
          <Stethoscope size={24} />
        </div>
        {!isCollapsed && <span className="font-bold text-xl tracking-tight">MediStream</span>}
      </div>

      <nav className="flex-1 mt-6 px-3 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              currentTab === item.id 
                ? 'bg-indigo-600 shadow-lg shadow-indigo-600/20' 
                : 'hover:bg-indigo-900/40 text-indigo-300'
            }`}
          >
            <item.icon size={20} />
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-900/50">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center gap-4 px-4 py-3 rounded-xl hover:bg-indigo-900/40 text-indigo-300 transition-all"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          {!isCollapsed && <span className="font-medium">Collapse</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
