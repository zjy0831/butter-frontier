import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  CheckCircle2, 
  FileWarning, 
  ShieldAlert,
  Sparkles,
  ArrowRight,
  GitCommit,
  Send
} from 'lucide-react';

interface SDFulfillmentProps {
  onUpdateData?: (data: any) => void;
}

const InterventionQueue: React.FC<SDFulfillmentProps> = ({ onUpdateData }) => {
  const [activeTicket, setActiveTicket] = useState('ticket-1');
  const [isTyping, setIsTyping] = useState(false);
  const [ticketStatus, setTicketStatus] = useState<'pending' | 'resolved'>('pending');

  const tickets = [
    {
      id: 'ticket-1',
      title: 'Visa Policy Conflict',
      client: 'TechCorp Global',
      employee: 'Alex Morgan (SG)',
      time: '12 mins ago',
      priority: 'High',
      icon: <ShieldAlert size={16} className="text-red-500" />,
      bg: 'bg-red-50',
      border: 'border-red-200'
    },
    {
      id: 'ticket-2',
      title: 'Missing P45 Document',
      client: 'Acme Corp',
      employee: 'Sarah Jenkins (UK)',
      time: '1 hour ago',
      priority: 'Medium',
      icon: <FileWarning size={16} className="text-amber-500" />,
      bg: 'bg-amber-50',
      border: 'border-amber-200'
    },
    {
      id: 'ticket-3',
      title: 'Salary below minimum wage',
      client: 'StartUp Inc',
      employee: 'Yuki Tanaka (JP)',
      time: '3 hours ago',
      priority: 'High',
      icon: <AlertTriangle size={16} className="text-orange-500" />,
      bg: 'bg-orange-50',
      border: 'border-orange-200'
    }
  ];

  const handleResolve = () => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setTicketStatus('resolved');
      onUpdateData?.({ status: 'resolved' });
    }, 1500);
  };

  return (
    <div className="flex h-full w-full bg-slate-50/50">
      {/* Left Queue List */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-500" />
            Intervention Queue
            <span className="ml-auto bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">3</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">AI paused these workflows for your review</p>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {tickets.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTicket(t.id)}
              className={`w-full text-left p-3 rounded-xl transition-all border ${
                activeTicket === t.id 
                  ? 'bg-white border-primary-200 shadow-md ring-1 ring-primary-100 relative' 
                  : 'bg-transparent border-transparent hover:bg-slate-50'
              }`}
            >
              {activeTicket === t.id && (
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary-600 rounded-r-full" />
              )}
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {t.icon} {t.client}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">{t.time}</span>
              </div>
              <h3 className={`text-sm font-bold mb-1 truncate ${activeTicket === t.id ? 'text-primary-900' : 'text-slate-800'}`}>
                {t.title}
              </h3>
              <p className="text-xs text-slate-500 truncate">Employee: {t.employee}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Resolution Workspace */}
      <div className="flex-1 flex flex-col relative bg-white">
        {activeTicket === 'ticket-1' ? (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white z-10 sticky top-0">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="bg-red-100 text-red-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded border border-red-200">High Priority</span>
                  <p className="text-xs font-medium text-slate-500 flex items-center gap-1"><GitCommit size={14}/> Client: TechCorp • EoR Onboarding</p>
                </div>
                <h1 className="text-2xl font-display font-bold text-slate-900">Visa Policy Conflict</h1>
              </div>
              {ticketStatus === 'resolved' && (
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg border border-emerald-200 font-bold text-sm">
                  <CheckCircle2 size={18} /> Resumed by AI
                </div>
              )}
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
              {/* Context Block from AI */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-bl-full -z-0" />
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-2 mt-1">AI Context & Analysis</h3>
                    <p className="text-slate-700 text-sm leading-relaxed mb-4">
                      While automating the EoR Onboarding for <b>Alex Morgan</b> in Singapore, I detected a conflict. The client requested an <b>Employment Pass (EP)</b>, but the uploaded candidate documents only contain a High School Diploma. 
                    </p>
                    <div className="bg-white border text-sm text-slate-600 border-red-100 rounded-lg p-3 border-l-4 border-l-red-500">
                      <b>MOM Regulation Failure:</b> EP requires a recognized Bachelor's degree or higher.
                    </div>
                  </div>
                </div>
              </div>

              {/* Resolution Options */}
              <AnimatePresence>
                {ticketStatus === 'pending' ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
                      Proposed Resolutions
                    </h3>
                    
                    <button onClick={handleResolve} className="w-full text-left bg-white border border-slate-200 hover:border-primary-400 hover:shadow-md rounded-xl p-5 transition-all group relative overflow-hidden">
                      <div className="absolute top-0 left-0 bottom-0 w-1 bg-transparent group-hover:bg-primary-500 transition-colors" />
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-slate-900 text-base mb-1 group-hover:text-primary-700 transition-colors">Option 1: Advise S-Pass Alternative</h4>
                          <p className="text-sm text-slate-500">Auto-draft an email to the client explaining the MOM regulation and propose switching to an S-Pass based on candidate's diploma.</p>
                        </div>
                        <ArrowRight className="text-slate-300 group-hover:text-primary-500 transition-colors transform group-hover:translate-x-1" />
                      </div>
                    </button>

                    <button className="w-full text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-all opacity-70 hover:opacity-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-slate-900 text-base mb-1">Option 2: Request Missing Degree</h4>
                          <p className="text-sm text-slate-500">Auto-contact candidate Alex Morgan to ask if they omitted attaching a Bachelor's degree.</p>
                        </div>
                      </div>
                    </button>
                    
                    <div className="flex items-center justify-center my-6">
                      <div className="h-px bg-slate-200 flex-1" />
                      <span className="text-xs text-slate-400 font-medium px-4 uppercase tracking-widest">OR INSTRUCT AI Customly</span>
                      <div className="h-px bg-slate-200 flex-1" />
                    </div>

                    {/* Chat Input for custom overriding */}
                    <div className="relative bg-white rounded-2xl shadow-sm border border-slate-200 p-2 flex items-end">
                      <textarea
                        placeholder="Type a custom instruction... (e.g. 'Reject the order entirely')"
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-0 resize-none py-3 px-4 text-slate-900 placeholder:text-slate-400 text-sm min-h-[50px]"
                        rows={1}
                      />
                      <button className="p-2 mb-1 mr-1 bg-slate-900 text-white rounded-xl hover:bg-primary-600 transition-all">
                        <Send size={16} />
                      </button>
                    </div>

                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-emerald-900 mb-2">Issue Resolved. Workflow Resumed.</h3>
                        <p className="text-sm text-emerald-800 leading-relaxed mb-4">
                          I have drafted the email proposing the S-Pass alternative to TechCorp Global. The context has been documented.
                        </p>
                        <div className="bg-white/60 p-4 rounded-xl border border-emerald-200/50 text-sm">
                          <p className="font-mono text-xs text-slate-500 mb-2">AUTOMATED ACTION LOG:</p>
                          <ul className="list-disc pl-4 space-y-1 text-slate-700">
                            <li>Generated Email Draft: <i>"Subject: Important Update Regarding EP Visa Application..."</i></li>
                            <li>Updated underlying order status to: <code>Pending Client S-Pass Decision</code></li>
                            <li>Logged policy conflict in client's permanent Knowledge Graph.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* AI Processing Overlay */}
              {isTyping && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-50 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4 border border-slate-100">
                    <div className="flex gap-2">
                       <span className="w-3 h-3 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                       <span className="w-3 h-3 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                       <span className="w-3 h-3 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <p className="text-sm font-bold text-slate-700">AI is executing your resolution...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
            <AlertTriangle size={48} className="text-slate-200 mb-4" />
            <p className="text-lg font-medium text-slate-500">Select an intervention ticket from the queue</p>
            <p className="text-sm">These exceptions require human judgment to unblock.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterventionQueue;
