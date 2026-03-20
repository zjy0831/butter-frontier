import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Rocket,
  Calculator,
  ShieldAlert,
  Globe2,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

interface CopilotHomeProps {
  onStartConversation: (intent: string) => void;
}

const CopilotHome: React.FC<CopilotHomeProps> = ({ onStartConversation }) => {

  const suggestedActions = [
    {
      id: 'hire',
      icon: <Rocket size={20} className="text-primary-600" />,
      title: 'Hire a new employee',
      desc: 'Start an EOR or Contractor onboarding in 200+ countries.',
      intent: 'I need to hire a software engineer in Singapore next month.',
      bg: 'bg-primary-50/50',
      border: 'border-primary-100',
      hover: 'hover:bg-primary-50 hover:border-primary-200'
    },
    {
      id: 'payroll_approve',
      icon: <CheckCircle2 size={20} className="text-emerald-600" />,
      title: 'Approve March Payroll',
      desc: 'Global payroll amounts are calculated. Requires your final sign-off.',
      intent: 'Review and approve the global payroll for March.',
      bg: 'bg-emerald-50/50',
      border: 'border-emerald-100',
      hover: 'hover:bg-emerald-50 hover:border-emerald-200',
      tag: 'Action Required',
      tagColor: 'bg-emerald-100 text-emerald-700'
    },
    {
      id: 'compliance',
      icon: <ShieldAlert size={20} className="text-amber-600" />,
      title: 'France Labor Law Update',
      desc: 'New minimum wage policy detected. May affect 2 employees.',
      intent: 'Analyze how the new France labor law impacts our current employees.',
      bg: 'bg-amber-50/50',
      border: 'border-amber-100',
      hover: 'hover:bg-amber-50 hover:border-amber-200',
      tag: 'Risk Alert',
      tagColor: 'bg-amber-100 text-amber-700'
    },
    {
      id: 'cost_estimate',
      icon: <Calculator size={20} className="text-purple-600" />,
      title: 'Generate Cost Estimate',
      desc: 'Compare employer burden costs across different regions.',
      intent: 'Compare the total employer cost of hiring a $100k role in UK vs Germany.',
      bg: 'bg-purple-50/50',
      border: 'border-purple-100',
      hover: 'hover:bg-purple-50 hover:border-purple-200'
    }
  ];

  return (
    <div className="flex flex-col items-center p-8 max-w-5xl mx-auto w-full relative min-h-full">
      {/* Top AI Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-2xl px-5 py-3 shadow-sm mb-12"
      >
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <p className="text-sm font-medium text-slate-700">
            ButterAI is actively monitoring <span className="font-bold text-slate-900">4 Entities</span> and <span className="font-bold text-slate-900">128 Employees</span>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5"><Globe2 size={16} className="text-slate-400" /> 12 Countries</span>
          <span className="flex items-center gap-1.5"><Clock size={16} className="text-slate-400" /> Last synced: Just now</span>
        </div>
      </motion.div>

      {/* Main Greeting Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center w-full max-w-2xl mb-12 flex-1"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-primary-600/30 mx-auto mb-8 border-4 border-white">
          <Sparkles size={36} className="text-white" />
        </div>
        <h1 className="text-3xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 mb-4 tracking-tight">
          Good morning, Manager Wang.
        </h1>
        <p className="text-xl text-slate-500 leading-relaxed font-light">
          Your global operations are running smoothly. I've prepared a few smart suggestions for you today.
        </p>
      </motion.div>

      {/* Intelligent Action Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12"
      >
        {suggestedActions.map((action) => (
          <button
            key={action.id}
            onClick={() => onStartConversation(action.intent)}
            className={`relative flex flex-col items-start p-6 rounded-2xl border ${action.border} ${action.bg} ${action.hover} transition-all duration-300 text-left group shadow-sm hover:shadow-md overflow-hidden`}
          >
            {/* Tag if exists */}
            {action.tag && (
              <span className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${action.tagColor}`}>
                {action.tag}
              </span>
            )}

            <div className="flex items-center gap-4 mb-3 w-full">
              <div className={`p-3 rounded-xl bg-white shadow-sm shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                {action.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-lg">
                {action.title}
              </h3>
            </div>

            <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-2">
              {action.desc}
            </p>

            <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-primary-600 opacity-80 group-hover:opacity-100 transition-opacity">
              <span>Execute with Copilot</span>
              <ArrowRight size={16} className="-ml-1 group-hover:ml-0 transition-all" />
            </div>
          </button>
        ))}
      </motion.div>

    </div>
  );
};

export default CopilotHome;