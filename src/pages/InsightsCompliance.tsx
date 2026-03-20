import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle, 
  ArrowUpRight, 
  BarChart3, 
  Scale,
  ArrowRight,
  TrendingDown,
  Globe2
} from 'lucide-react';

const InsightsCompliance: React.FC = () => {

  const insights = [
    {
      id: 1,
      type: 'cost',
      title: 'EMEA Contractor Spends are rising',
      desc: 'Overall hourly billing for independent contractors in Germany and UK has increased by 14% Q-o-Q. AI suggests converting 4 high-utilization contractors to full-time EoR to save ~12% annually.',
      impact: 'Est. Savings: $42,000/yr',
      action: 'Simulate Conversion',
      icon: <TrendingUp size={20} className="text-amber-600" />,
      color: 'bg-amber-100 text-amber-700 border-amber-200'
    },
    {
      id: 2,
      type: 'retention',
      title: 'Retention Risk: APAC Engineering',
      desc: 'Salary benchmarks for Senior Engineers in Singapore are now trailing the market median by 8.5%. 3 key employees have high attrition risk profiles based on market velocity.',
      impact: 'High Risk',
      action: 'Review Market Data',
      icon: <AlertCircle size={20} className="text-rose-600" />,
      color: 'bg-rose-100 text-rose-700 border-rose-200'
    }
  ];

  const regulations = [
    {
      country: 'Spain',
      flag: '🇪🇸',
      title: 'New Digital Nomad Tax Regime',
      date: 'Effective Jan 1, 2027',
      status: 'ButterAI is already adapting your workflows',
      statusColor: 'text-emerald-600'
    },
    {
      country: 'Japan',
      flag: '🇯🇵',
      title: 'Revised Overtime Cap Regulations',
      date: 'Pending Diet Approval (Q4 2026)',
      status: 'Payload logic requires your review',
      statusColor: 'text-amber-600'
    },
    {
      country: 'United States',
      flag: '🇺🇸',
      title: 'Federal Minimum Wage Adjustment',
      date: 'Effective Jul 1, 2026',
      status: '2 employees will be impacted',
      statusColor: 'text-indigo-600'
    }
  ];

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-y-auto w-full relative">
      <div className="max-w-7xl mx-auto w-full px-8 py-10">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2 flex items-center gap-3">
               Insights & Compliance
            </h1>
            <p className="text-slate-500">
               Proactive algorithmic analysis of your global workforce data and statutory landscapes.
            </p>
          </div>
          <button className="bg-white border border-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-2">
             <BarChart3 size={18} /> Generate Custom Board
          </button>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.0}} className="bg-emerald-600 rounded-2xl p-5 text-white shadow-lg shadow-emerald-600/20 relative overflow-hidden">
             <div className="absolute -right-4 -top-8 text-emerald-500 opacity-50">
               <ShieldCheck size={120} />
             </div>
             <div className="relative z-10">
                <p className="text-emerald-100 text-sm font-bold uppercase tracking-wider mb-1">Global Health Score</p>
                <p className="text-5xl font-display font-bold mb-2">99<span className="text-2xl opacity-70">/100</span></p>
                <p className="text-xs font-medium text-emerald-100 flex items-center gap-1"><ArrowUpRight size={14} /> +2 pts since last month</p>
             </div>
          </motion.div>

          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.1}} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
               <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                 <Scale size={20} />
               </div>
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Entities Compliant</p>
            <p className="text-3xl font-display font-bold text-slate-900">14 <span className="text-lg text-slate-400 font-normal">/14</span></p>
          </motion.div>

          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.2}} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
               <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                 <AlertCircle size={20} />
               </div>
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Pending AI Reviews</p>
            <p className="text-3xl font-display font-bold text-slate-900">03</p>
          </motion.div>

          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.3}} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
               <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                 <Globe2 size={20} />
               </div>
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Payroll Variance</p>
            <p className="text-3xl font-display font-bold text-slate-900 flex items-center gap-2">
               -1.2% <TrendingDown size={20} className="text-emerald-500" />
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Deep Insights (Left, takes 2 columns) */}
           <div className="lg:col-span-2 space-y-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles size={20} className="text-primary-500" /> AI Strategic Insights
              </h2>
              
              <div className="grid grid-cols-1 gap-4">
                 {insights.map(item => (
                   <motion.div 
                     key={item.id} 
                     whileHover={{ scale: 1.01 }}
                     className="bg-white border border-slate-200 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all cursor-pointer group"
                   >
                     <div className="flex items-start gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${item.color}`}>
                          {item.icon}
                        </div>
                        <div className="flex-1 pt-1">
                           <div className="flex items-center justify-between mb-1">
                             <h3 className="font-bold text-lg text-slate-900">{item.title}</h3>
                             <span className="text-[11px] font-bold px-2 py-1 rounded-md bg-slate-100 text-slate-500 uppercase tracking-widest">
                               {item.impact}
                             </span>
                           </div>
                           <p className="text-slate-600 text-sm leading-relaxed mb-4">
                             {item.desc}
                           </p>
                           
                           <div className="flex items-center gap-4 border-t border-slate-100 pt-4">
                              <button className="text-primary-600 font-bold text-sm hover:text-primary-700 flex items-center gap-1 transition-colors">
                                {item.action} <ArrowRight size={16} />
                              </button>
                              <div className="w-1 h-1 bg-slate-300 rounded-full" />
                              <button className="text-slate-400 font-medium text-sm hover:text-slate-700 transition-colors">
                                Ask AI for details
                              </button>
                           </div>
                        </div>
                     </div>
                   </motion.div>
                 ))}

                 {/* "Ask more" prompt */}
                 <div className="bg-primary-50/50 border border-primary-100 border-dashed rounded-3xl p-6 text-center mt-2 group cursor-pointer hover:bg-primary-50 transition-colors">
                    <p className="text-primary-700 font-medium text-sm flex items-center justify-center gap-2">
                       <Sparkles size={16} className="group-hover:animate-pulse" />
                       Ask ButterAI to analyze custom metrics, like "Compare Q1 churn rates between US and JP entities"
                    </p>
                 </div>
              </div>
           </div>

           {/* Legal Horizon (Right, 1 column) */}
           <div className="space-y-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Scale size={20} className="text-slate-500" /> Regulatory Horizon
              </h2>
              
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm h-full max-h-[600px] overflow-y-auto">
                 <p className="text-sm text-slate-500 mb-6">
                   Upcoming statutory changes curated specifically for your geographical footprint.
                 </p>
                 
                 <div className="space-y-6">
                    {regulations.map((reg, idx) => (
                      <div key={idx} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-[-24px] before:w-[2px] before:bg-slate-100 last:before:hidden">
                         <div className="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                         <div className="text-2xl mb-1">{reg.flag}</div>
                         <h4 className="font-bold text-slate-900 text-sm line-clamp-2 leading-snug mb-1">{reg.title}</h4>
                         <p className="text-xs font-bold text-slate-400 mb-2">{reg.date}</p>
                         <p className={`text-[11px] font-bold px-2 py-1 rounded-md bg-slate-50 inline-block ${reg.statusColor}`}>
                           {reg.status}
                         </p>
                      </div>
                    ))}
                 </div>
                 
                 <button className="w-full mt-8 py-2.5 bg-slate-50 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-100 transition-colors">
                    View Full Compliance Report
                 </button>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

export default InsightsCompliance;
