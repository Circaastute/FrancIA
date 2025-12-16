import React from 'react';
import { BookOpen, MessageCircle, BarChart2, GraduationCap } from 'lucide-react';

interface SidebarProps {
  activeTab: 'learn' | 'chat' | 'profile';
  setActiveTab: (tab: 'learn' | 'chat' | 'profile') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'learn', icon: BookOpen, label: 'Learn' },
    { id: 'chat', icon: MessageCircle, label: 'AI Tutor' },
    // { id: 'profile', icon: BarChart2, label: 'Profile' }, // Kept simple for now
  ] as const;

  return (
    <div className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col h-full flex-shrink-0">
      <div className="p-6 flex items-center justify-center md:justify-start gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold text-slate-800 hidden md:block">FrancIA</span>
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-indigo-50 text-indigo-600 font-semibold shadow-sm'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="hidden md:block">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-4 text-white hidden md:block">
          <p className="text-sm font-medium opacity-90">Daily Streak</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-2xl font-bold">🔥 3</span>
            <span className="text-xs opacity-75">days</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
