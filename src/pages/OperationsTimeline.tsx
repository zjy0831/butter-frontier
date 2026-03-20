import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2, Clock, AlertTriangle, ArrowRight, User, Building2,
  Calendar, FileText, Activity, Inbox, MoreHorizontal, Sparkles, Briefcase
} from 'lucide-react';

// --- Static Data Mockup for Pipeline ---
const pipelineData = {
  newRequired: [
    {
      id: 'op-1',
      title: 'EoR Onboarding: Alex Morgan',
      location: 'Singapore',
      tag: 'EoR Service',
      created: 'Created 2 hrs ago',
      desc: 'AI collected initial 100k SGD salary and 20 days PTO terms. Pending service desk assignment and contract drafting.',
      icon: <User size={16} />
    },
    {
      id: 'op-2',
      title: 'Add Independent Contractor',
      location: 'Germany',
      tag: 'Global Contractor',
      created: 'Created 5 hrs ago',
      desc: 'Awaiting client to deposit pre-funding for initial setup. AI flagged local classification compliance risks.',
      icon: <Briefcase size={16} />
    }
  ],
  inProgress: [
    {
      id: 'op-3',
      title: 'Employment Pass Renewal: Sarah',
      location: 'Singapore',
      tag: 'Mobility',
      started: 'Started Mar 10',
      progress: 35,
      isOverdue: true,
      overdueReason: 'Client Action Blocking: Passport Scan Missing (Overdue 3 days)',
      icon: <FileText size={16} />
    },
    {
      id: 'op-4',
      title: 'Q1 Global March Payroll',
      location: 'Global (14 Countries)',
      tag: 'Payroll',
      started: 'Started Mar 1',
      progress: 85,
      isOverdue: false,
      desc: 'AI is finalizing gross-to-net anomaly checks for 1,243 employees.',
      icon: <Calendar size={16} />
    }
  ],
  completed: [
    {
      id: 'op-5',
      title: 'New Legal Entity Setup',
      location: 'Vietnam',
      tag: 'Entity Mgmt',
      closed: 'Closed Feb 28',
      desc: 'Successfully registered with DPI Hanoi. BIPO platform configuration done.',
      insight: 'Completed 5 days ahead of schedule via AI translation mapping.',
      icon: <Building2 size={16} />
    },
    {
      id: 'op-6',
      title: 'Year-End Tax Forms Generation',
      location: 'United States',
      tag: 'Payroll',
      closed: 'Closed Feb 15',
      desc: 'Sent 145 digital W-2 forms via secure employee portal.',
      icon: <CheckCircle2 size={16} />
    }
  ]
};

// --- Reusable Small Icons ---


const OperationsTimeline: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-slate-50 relative overflow-y-auto">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-80 bg-gradient-to-b from-slate-200/50 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full px-8 py-10 flex flex-col relative z-10 h-full">

        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 shrink-0">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2 flex items-center gap-3">
              Operations Timeline
            </h1>
            <p className="text-slate-500">
              Track and manage your global service requests across delivery stages at a glance.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white border border-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
              <Activity size={18} /> Export Report
            </button>
          </div>
        </div>

        {/* Kanban Board Container */}
        <div className="flex-1 min-h-[500px] flex flex-col lg:flex-row gap-6 pb-10 overflow-x-auto">

          {/* Column 1: New / Required */}
          <div className="flex-1 flex flex-col min-w-[350px] bg-slate-100/50 rounded-3xl border border-slate-200/60 p-4">
            <div className="flex items-center justify-between mb-4 px-2 pt-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Inbox size={18} className="text-blue-500" />
                <h2 className="font-bold text-lg">New / Required</h2>
                <span className="bg-blue-100 text-blue-700 font-bold text-xs px-2 py-0.5 rounded-full">
                  {pipelineData.newRequired.length}
                </span>
              </div>
              <button className="p-1 hover:bg-slate-200 rounded text-slate-400">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto flex-1 pb-4 px-1">
              {pipelineData.newRequired.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                  key={item.id}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-50 text-blue-700 uppercase tracking-widest text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1.5 border border-blue-100">
                      {item.icon} {item.tag}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">{item.created}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1 group-hover:text-primary-600 transition-colors">{item.title}</h3>
                  <p className="text-sm font-semibold text-slate-600 mb-3">{item.location}</p>
                  <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-dashed border-slate-200">
                    {item.desc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                      <Clock size={14} className="animate-pulse" /> Pending Dispatch
                    </div>
                    <button className="text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: In Progress */}
          <div className="flex-1 flex flex-col min-w-[350px] bg-slate-100/50 rounded-3xl border border-slate-200/60 p-4 relative">
            <div className="flex items-center justify-between mb-4 px-2 pt-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Activity size={18} className="text-primary-500" />
                <h2 className="font-bold text-lg">In Progress</h2>
                <span className="bg-primary-100 text-primary-700 font-bold text-xs px-2 py-0.5 rounded-full">
                  {pipelineData.inProgress.length}
                </span>
              </div>
              <button className="p-1 hover:bg-slate-200 rounded text-slate-400">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto flex-1 pb-4 px-1">
              {pipelineData.inProgress.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + idx * 0.1 }}
                  key={item.id}
                  className={`bg-white p-5 rounded-2xl shadow-sm border ${item.isOverdue ? 'border-red-300 ring-2 ring-red-50' : 'border-slate-200'} hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden`}
                >
                  {/* Overdue highlight strip */}
                  {item.isOverdue && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-500 rounded-l-2xl" />}

                  <div className="flex items-center justify-between mb-3">
                    <span className={`uppercase tracking-widest text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1.5 border ${item.isOverdue ? 'bg-red-50 text-red-700 border-red-200' : 'bg-primary-50 text-primary-700 border-primary-100'}`}>
                      {item.icon} {item.tag}
                    </span>
                    <span className={`text-[11px] font-bold ${item.isOverdue ? 'text-red-500' : 'text-slate-400'}`}>{item.started}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1 leading-tight">{item.title}</h3>
                  <p className="text-sm font-semibold text-slate-600 mb-4">{item.location}</p>

                  {/* Dynamic Body: Normal vs Overdue */}
                  {item.isOverdue ? (
                    <div className="bg-red-50 p-3 rounded-xl border border-red-100 flex items-start gap-2 mb-4">
                      <AlertTriangle size={16} className="text-red-600 mt-0.5 shrink-0" />
                      <p className="text-xs font-bold text-red-800 leading-relaxed">
                        {item.overdueReason}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-dashed border-slate-200 mb-4">
                      {item.desc}
                    </p>
                  )}

                  {/* Progress Bar */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
                      <span className={item.isOverdue ? 'text-red-600 uppercase' : 'text-primary-600 uppercase'}>
                        {item.isOverdue ? 'Blocked' : 'Processing'}
                      </span>
                      <span className="text-slate-500">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${item.isOverdue ? 'bg-red-500' : 'bg-primary-500'}`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 3: Completed */}
          <div className="flex-1 flex flex-col min-w-[350px] bg-slate-100/50 rounded-3xl border border-slate-200/60 p-4">
            <div className="flex items-center justify-between mb-4 px-2 pt-2">
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle2 size={18} className="text-emerald-500" />
                <h2 className="font-bold text-lg">Completed</h2>
                <span className="bg-emerald-100 text-emerald-700 font-bold text-xs px-2 py-0.5 rounded-full">
                  {pipelineData.completed.length}
                </span>
              </div>
              <button className="p-1 hover:bg-slate-200 rounded text-slate-400">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto flex-1 pb-4 px-1">
              {pipelineData.completed.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + idx * 0.1 }}
                  key={item.id}
                  className="bg-white/60 p-5 rounded-2xl border border-slate-200 hover:bg-white transition-colors cursor-pointer group grayscale hover:grayscale-0 relative"
                >
                  {/* Verified Stamp */}
                  <div className="absolute top-4 right-4 text-emerald-500 opacity-20 group-hover:opacity-40 transition-opacity">
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center -rotate-12">
                      <span className="text-[8px] font-black uppercase">Done</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-emerald-50 text-emerald-700 uppercase tracking-widest text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1.5 border border-emerald-100">
                      {item.icon} {item.tag}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">{item.closed}</span>
                  </div>
                  <h3 className="font-bold text-slate-700 mb-1 line-through decoration-slate-300">{item.title}</h3>
                  <p className="text-sm font-semibold text-slate-500 mb-3">{item.location}</p>
                  <p className="text-xs text-slate-400 mb-4">
                    {item.desc}
                  </p>

                  {item.insight && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-start gap-2">
                      <Sparkles size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-[11px] font-bold text-emerald-700 leading-relaxed">
                        {item.insight}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OperationsTimeline;
