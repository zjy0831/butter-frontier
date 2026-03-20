import React, { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Home,
  CheckSquare,
  Users,
  GitCommit,
  PieChart,
  Activity,
  AlertCircle,
  Network,
  BookOpen,
  BrainCircuit,
  MessageSquare,
  CircleDashed,
  MoreVertical,
  Menu,
  ArrowRightLeft,
  Plus,
  Bell,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
  rightRail?: React.ReactNode;
  role?: 'client' | 'sd';
  onRoleToggle?: () => void;
  activeMenu?: string;
  onMenuSelect?: (menuId: string) => void;
}

const clientMenu = [
  { icon: <Home size={18} />, label: 'Copilot Home', id: 'home' },
  { icon: <CheckSquare size={18} />, label: 'Action Center', id: 'action' },
  { icon: <Users size={18} />, label: 'Global Team & Assets', id: 'team' },
  { icon: <GitCommit size={18} />, label: 'Operations Timeline', id: 'ops' },
  { icon: <PieChart size={18} />, label: 'Insights & Compliance', id: 'insights' },
];

const sdMenu = [
  { icon: <Activity size={18} />, label: 'Triage & Command Center', id: 'triage' },
  { icon: <AlertCircle size={18} />, label: 'Intervention Queue', id: 'intervention' },
  { icon: <Network size={18} />, label: 'Active Workflows', id: 'workflows' },
  { icon: <BookOpen size={18} />, label: 'Client Contexts', id: 'contexts' },
  { icon: <BrainCircuit size={18} />, label: 'AI Performance', id: 'ai' },
];

const Layout: React.FC<LayoutProps> = ({ children, rightRail, role = 'client', onRoleToggle, activeMenu, onMenuSelect }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const currentMenu = role === 'client' ? clientMenu : sdMenu;

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Left Sidebar */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-slate-200 bg-white flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20 flex-shrink-0 overflow-hidden"
          >
            <div className="p-5 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-md shadow-primary-600/20">
                  <span className="text-white font-bold font-display text-lg">B</span>
                </div>
                <span className="font-display font-bold text-lg tracking-tight text-slate-900">Butter<span className="text-primary-600">AI</span></span>
              </div>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors">
                <Search size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col pt-4">
              {/* Main Navigation Menu */}
              <div className="px-3 space-y-1 mb-8">
                <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">
                  {role === 'client' ? 'Client Workspace' : 'Service Delivery'}
                </h3>
                {currentMenu.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onMenuSelect?.(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeMenu === item.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                  >
                    <span className={`${activeMenu === item.id ? 'text-primary-600' : 'text-slate-400'}`}>
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Recent Active Tasks (Keep some context) */}
              <div className="px-3 space-y-1">
                <div className="flex items-center justify-between px-3 mb-2">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <CircleDashed size={12} /> Recent Threads
                  </h3>
                  <button className="text-slate-400 hover:text-primary-600">
                    <Plus size={14} />
                  </button>
                </div>
                <TaskItem
                  title="Hire Alex Morgan (Germany)"
                  status={role === 'client' ? "Pending your review" : "Waiting for client"}
                  statusColor="text-amber-500"
                />
                <TaskItem
                  title="March Global Payroll"
                  status="Data processed"
                  statusColor="text-blue-500"
                />
              </div>
            </div>

            {/* User Profile & Role Switcher */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 mt-auto">
              <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white cursor-pointer transition-all border border-transparent hover:border-slate-200 hover:shadow-sm group relative" onClick={onRoleToggle}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${role === 'client' ? 'bg-primary-100 text-primary-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {role === 'client' ? 'W' : 'I'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate group-hover:text-primary-700 transition-colors">
                    {role === 'client' ? 'Manager Wang' : 'Ivan Huang'}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {role === 'client' ? 'Client HR Director' : 'Service Delivery (SD)'}
                  </p>
                </div>
                {/* Switch indicator */}
                <div className="px-2">
                  <ArrowRightLeft size={16} className="text-slate-400 group-hover:text-primary-600 transition-colors" />
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Stage */}
      <main className="flex-1 flex flex-col min-w-0 relative bg-white">
        {/* Header */}
        <header className="h-14 border-b border-slate-100 bg-white/80 backdrop-blur-md flex items-center justify-between px-4 z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
            >
              <Menu size={18} />
            </button>
            <span className="text-sm font-semibold text-slate-900">
              {currentMenu.find(m => m.id === activeMenu)?.label || 'Workspace'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-hidden flex relative">
          <div className="flex-1 overflow-y-auto flex flex-col relative z-0 scroll-smooth">
            {children}
          </div>

          {/* Right Rail (Context Rail) - Optional */}
          <AnimatePresence>
            {rightRail && (
              <motion.div
                initial={{ width: 0, opacity: 0, borderLeftWidth: 0 }}
                animate={{ width: 460, opacity: 1, borderLeftWidth: 1 }}
                exit={{ width: 0, opacity: 0, borderLeftWidth: 0 }}
                className="bg-slate-50 border-slate-200 flex-shrink-0 overflow-y-auto"
              >
                {rightRail}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

interface TaskItemProps {
  title: string;
  status: string;
  statusColor: string;
  active?: boolean;
  icon?: ReactNode;
}

const TaskItem = ({ title, status, statusColor, active = false, icon }: TaskItemProps) => (
  <button className={`w-full text-left flex items-start gap-3 p-2.5 rounded-lg text-sm transition-all duration-200 group relative ${active
    ? 'bg-primary-50'
    : 'hover:bg-slate-50'
    }`}>
    {active && <div className="absolute left-0 top-2 bottom-2 w-1 bg-primary-600 rounded-r-full" />}
    <div className="mt-0.5 shrink-0">
      {icon || <MessageSquare size={14} className={active ? 'text-primary-600' : 'text-slate-400'} />}
    </div>
    <div className="flex-1 min-w-0">
      <p className={`font-semibold truncate ${active ? 'text-primary-900' : 'text-slate-700'}`}>
        {title}
      </p>
      <p className={`text-xs truncate mt-0.5 flex items-center gap-1.5 ${statusColor}`}>
        {!icon && <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />}
        {status}
      </p>
    </div>
    <div className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-200 rounded shrink-0">
      <MoreVertical size={14} className="text-slate-400" />
    </div>
  </button>
);

export default Layout;
