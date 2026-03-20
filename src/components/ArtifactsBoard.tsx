import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, User, MapPin, Globe, Briefcase, 
  DollarSign, CheckCircle2, AlertTriangle, 
  Target, Network 
} from 'lucide-react';
import type { ExtractedData } from '../App';

interface ArtifactsBoardProps {
  currentRole: 'client' | 'sd';
  extractedData: ExtractedData;
}

const FieldRow = ({ icon: Icon, label, value, hasIssue, isSd }: { icon: any, label: string, value?: string, hasIssue?: boolean, isSd: boolean }) => (
  <div className={`flex items-center gap-3 p-3 rounded-xl border ${value ? (hasIssue ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200 shadow-sm') : 'bg-slate-50 border-dashed border-slate-200'} transition-all`}>
    <div className={`shrink-0 ${value ? (hasIssue ? 'text-red-500' : (isSd ? 'text-emerald-600' : 'text-primary-600')) : 'text-slate-400'}`}>
      {hasIssue ? <AlertTriangle size={18} /> : <Icon size={18} />}
    </div>
    <div className="flex-1 min-w-0">
      <p className={`text-xs font-medium ${hasIssue ? 'text-red-500' : 'text-slate-500'}`}>{label}</p>
      <div className="flex items-center gap-2">
         <p className={`text-sm font-bold truncate ${value ? (hasIssue ? 'text-red-700' : 'text-slate-900') : 'text-slate-400'}`}>
           {value || 'Missing...'}
         </p>
      </div>
    </div>
    {value && !hasIssue && <CheckCircle2 size={16} className={`${isSd ? 'text-emerald-500' : 'text-green-500'} shrink-0`} />}
  </div>
);

const ArtifactsBoard: React.FC<ArtifactsBoardProps> = ({ currentRole, extractedData }) => {
  return (
    <div className="h-full flex flex-col bg-slate-50 border-l border-slate-200">
      {/* Dynamic Header - Focused Mode */}
      <div className="p-5 border-b border-slate-200 bg-white shadow-sm z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Target size={14} />
            Focused Workspace
          </h3>
          {extractedData.candidateName && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-1 rounded-md border border-amber-200 flex items-center gap-1.5 shadow-sm cursor-help"
              title="2 workflows were auto-branched from your massive input"
            >
              <Network size={12}/> 2 Auto-Forked Threads
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-inner ${extractedData.candidateName ? 'bg-gradient-to-br from-primary-100 to-indigo-50 text-primary-700 border-primary-200' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
            <User size={24} className={extractedData.candidateName ? "opacity-80" : ""} />
          </div>
          <div>
            {extractedData.candidateName ? (
              <>
                <h2 className="font-extrabold text-slate-900 text-lg tracking-tight">{extractedData.candidateName}</h2>
                <p className="text-xs text-primary-600 font-bold tracking-wide uppercase mt-0.5 max-w-[200px] truncate">
                  {extractedData.serviceModule} / {extractedData.location}
                </p>
              </>
            ) : (
              <>
                <h2 className="font-extrabold text-slate-400 text-lg tracking-tight">Awaiting Context</h2>
                <p className="text-xs text-slate-300 font-bold tracking-wide uppercase mt-0.5">
                  Start typing to generate workspace
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 relative bg-slate-50/50">
        <AnimatePresence mode="wait">
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 pb-6"
            >
               <div className="space-y-3">
                 <h4 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">Module & Project</h4>
                 <FieldRow icon={Briefcase} label="Service Module" value={extractedData.serviceModule} isSd={currentRole === 'sd'} />
                 <FieldRow icon={Globe} label="Location" value={extractedData.location} isSd={currentRole === 'sd'} />
                 <FieldRow icon={MapPin} label="Project Name" value={extractedData.project} isSd={currentRole === 'sd'} />
               </div>

               <div className="space-y-3 pt-2">
                 <h4 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">Service Details</h4>
                 <FieldRow icon={User} label="Candidate Name" value={extractedData.candidateName} isSd={currentRole === 'sd'} />
                 <FieldRow icon={DollarSign} label="Annual Salary" value={extractedData.salary} isSd={currentRole === 'sd'} />
                 <FieldRow icon={FileText} label="Visa Required" value={extractedData.visaStatus} isSd={currentRole === 'sd'} />
               </div>

               {extractedData.remarks && (
                 <div className="space-y-3 pt-2">
                   <h4 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">Remarks</h4>
                   <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                     <p className="text-sm text-slate-800 font-medium">"{extractedData.remarks}"</p>
                   </div>
                 </div>
               )}
               
               {/* Translucent overlay if data isn't complete yet to simulate it waiting to be populated */}
               {!extractedData.salary && (
                 <div className="absolute inset-x-4 bottom-0 h-48 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none" />
               )}
            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ArtifactsBoard;
