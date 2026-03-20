import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  FileSignature,
  DollarSign,
  FileWarning,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Clock,
  ExternalLink
} from 'lucide-react';

const ActionCenter: React.FC = () => {
  const pendingActions = [
    {
      id: 'a1',
      title: 'Approve Global March Payroll',
      type: 'Payroll',
      icon: <DollarSign size={24} className="text-emerald-600" />,
      bg: 'bg-emerald-50 text-emerald-700',
      border: 'border-emerald-200',
      desc: 'AI has calculated the global payroll across 4 entities. Total: $124,500.00 USD. No anomalies detected.',
      amount: '$124,500.00',
      entities: '4 Entities',
      deadline: 'Due in 2 days',
      primaryBtn: 'Review & Approve',
      requiresSignature: false
    },
    {
      id: 'a2',
      title: 'Sign EOR Contract: Alex Morgan',
      type: 'Onboarding',
      icon: <FileSignature size={24} className="text-primary-600" />,
      bg: 'bg-primary-50 text-primary-700',
      border: 'border-primary-200',
      desc: 'The SG Employment Contract has been drafted by AI based on standard MOM templates and your company policies.',
      amount: '100k SGD / year',
      entities: 'BIPO Singapore Entity',
      deadline: 'Due today',
      primaryBtn: 'Sign Document',
      requiresSignature: true
    },
    {
      id: 'a3',
      title: 'Provide Missing Expense Receipt',
      type: 'Reimbursement',
      icon: <FileWarning size={24} className="text-amber-600" />,
      bg: 'bg-amber-50 text-amber-700',
      border: 'border-amber-200',
      desc: 'Sarah Jenkins submitted a travel expense without the hotel receipt. AI cannot process it automatically.',
      amount: '$450.00',
      entities: 'UK Branch',
      deadline: 'Waiting for 3 days',
      primaryBtn: 'Upload Receipt',
      requiresSignature: false
    }
  ];

  return (
    <div className="h-full flex flex-col items-center bg-slate-50/30 overflow-y-auto">
      {/* Header section */}
      <div className="w-full bg-white border-b border-slate-200 px-8 flex-shrink-0">
        <div className="max-w-5xl mx-auto py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Action Center</h1>
          </div>
          <p className="text-slate-500 max-w-2xl">
            You have <span className="font-bold text-orange-600">3 documents</span> requiring your final authorization. Your AI agent has pre-compiled and verified all underlying data.
          </p>
        </div>
      </div>

      {/* Actions List */}
      <div className="max-w-5xl mx-auto w-full p-8 space-y-6">
        {pendingActions.map((action, idx) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center relative">

              {/* Top Right Tag */}
              <div className="absolute top-6 right-6 flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Clock size={14} className={action.id === 'a2' ? 'text-red-500' : ''} />
                <span className={action.id === 'a2' ? 'text-red-600' : ''}>{action.deadline}</span>
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl ${action.bg} flex items-center justify-center shrink-0 border border-white shadow-sm ring-1 ring-slate-100`}>
                {action.icon}
              </div>

              {/* Content */}
              <div className="flex-1 pr-12">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{action.title}</h3>
                <div className="flex items-center gap-3 text-sm font-medium mb-3">
                  <span className={`px-2 py-0.5 rounded-md ${action.bg} border ${action.border}`}>
                    {action.type}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-700">{action.entities}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-900 font-bold">{action.amount}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm w-full lg:w-4/5">
                  {action.desc}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="w-full md:w-auto flex flex-col gap-2 shrink-0 mt-4 md:mt-0 items-end">
                <button className="w-full md:w-46 bg-primary-600 hover:bg-primary-700 h-9 text-white text-sm font-bold px-4 rounded-lg shadow-md shadow-primary-600/20 transition-all active:scale-95 flex items-center justify-center gap-1.5 group">
                  {action.primaryBtn}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                {action.requiresSignature && (
                  <button className="w-full md:w-44 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-bold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm">
                    <ExternalLink size={14} className="text-slate-400" /> View Document
                  </button>
                )}
              </div>
            </div>

            {/* AI Assurance Footer */}
            <div className="bg-slate-50/80 px-8 py-3 border-t border-slate-100 flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-500" />
              <span className="text-xs font-medium text-slate-500">
                {action.id === 'a1' ? 'AI has verified payroll lines against previous month. Variance is within expected 2%.' :
                  action.id === 'a2' ? 'AI verified contract is fully compliant with Ministry of Manpower standards.' :
                    'AI paused this auto-reimbursement to adhere to your strict receipt-required policy.'}
              </span>
            </div>
          </motion.div>
        ))}

        <div className="text-center pt-8 pb-12">
          <p className="text-sm font-medium text-slate-400 flex items-center justify-center gap-2">
            <CheckCircle2 size={16} /> All other routine tasks have been handled by ButterAI seamlessly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActionCenter;
