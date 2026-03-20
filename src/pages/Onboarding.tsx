import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  User, 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  UploadCloud,
  Loader2,
  MessageSquare
} from 'lucide-react';

const OnboardingPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    country: '',
    role: '',
    salary: '',
    currency: 'USD',
    name: '',
    email: '',
    startDate: '',
    rawIntent: '',
    resumeFile: null as File | null
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="space-y-8 pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight mb-2">
          New Hire Onboarding
        </h1>
        <p className="text-slate-500 max-w-2xl text-lg">
          Complete the onboarding process for your new team member. 
          Our AI assistant will guide you through compliance checks and contract generation.
        </p>
      </header>

      {/* Progress Steps */}
      <div className="flex items-center justify-between relative mb-12 px-8">
        {/* Background Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10" />
        
        {/* Animated Progress Line */}
        <motion.div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary-600 origin-left -z-10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: (step - 1) / 4 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{ width: '100%' }}
        />
        
        {['Intent', 'Cost', 'Details', 'Compliance', 'Contract'].map((label, idx) => {
          const stepNum = idx + 1;
          const isActive = step >= stepNum;
          const isCurrent = step === stepNum;
          
          return (
            <div key={label} className="flex flex-col items-center gap-3 bg-slate-50 px-4 z-10">
              <motion.div 
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm
                  ${isActive 
                    ? 'bg-primary-600 text-white shadow-primary-600/30 ring-4 ring-primary-50' 
                    : 'bg-white text-slate-400 border border-slate-200'}
                `}
                animate={{
                  scale: isCurrent ? 1.2 : 1,
                  backgroundColor: isActive ? 'var(--color-primary-600)' : '#ffffff',
                  borderColor: isActive ? 'transparent' : 'var(--color-slate-200)',
                  color: isActive ? '#ffffff' : 'var(--color-slate-400)'
                }}
                transition={{ duration: 0.3 }}
              >
                {isActive ? <CheckCircle size={18} /> : stepNum}
              </motion.div>
              <motion.span 
                className={`text-xs font-bold uppercase tracking-wider ${isCurrent ? 'text-primary-700' : 'text-slate-400'}`}
                animate={{
                  color: isCurrent ? 'var(--color-primary-700)' : 'var(--color-slate-400)',
                  y: isCurrent ? -2 : 0
                }}
              >
                {label}
              </motion.span>
            </div>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          {step === 1 && <StepIntent key="intent" onNext={nextStep} formData={formData} setFormData={setFormData} />}
          {step === 2 && <StepCost key="cost" onNext={nextStep} onPrev={prevStep} formData={formData} />}
          {step === 3 && <StepDetails key="details" onNext={nextStep} onPrev={prevStep} formData={formData} setFormData={setFormData} />}
          {step === 4 && <StepCompliance key="compliance" onNext={nextStep} onPrev={prevStep} />}
          {step === 5 && <StepContract key="contract" onPrev={prevStep} />}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Step 1: Intent
const StepIntent = ({ onNext, formData, setFormData }: any) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [missingInfo, setMissingInfo] = useState<string | null>(null);

  // Debounced AI Analysis
  useEffect(() => {
    if (!formData.rawIntent.trim() || missingInfo) return;

    const timer = setTimeout(() => {
      setIsProcessing(true);
      
      // Simulate AI Parsing
      setTimeout(() => {
        const intentLower = formData.rawIntent.toLowerCase();
        const hasVisaContext = intentLower.includes('visa');
        
        // Simple entity extraction simulation based on keywords
        let extractedCountry = formData.country;
        let extractedRole = formData.role;
        let extractedSalary = formData.salary;

        if (intentLower.includes('germany')) extractedCountry = 'Germany';
        if (intentLower.includes('singapore')) extractedCountry = 'Singapore';
        
        if (intentLower.includes('engineer')) extractedRole = 'Senior Software Engineer';
        if (intentLower.includes('designer')) extractedRole = 'Product Designer';
        
        const salaryMatch = intentLower.match(/(\d+k|\d{2,3}(?:,\d{3})?)/);
        if (salaryMatch) {
          extractedSalary = salaryMatch[1].replace('k', '000').replace(',', '');
        }

        // Check for critical missing info
        if (extractedCountry === 'Germany' && !hasVisaContext) {
          setMissingInfo("Does the candidate require visa sponsorship?");
          setIsProcessing(false);
          return;
        }

        // One-way sync: Text -> Fields
        setFormData((prev: any) => ({
          ...prev,
          country: extractedCountry,
          role: extractedRole,
          salary: extractedSalary,
          currency: 'EUR'
        }));
        setIsProcessing(false);
      }, 800);
    }, 1000); // 1s debounce

    return () => clearTimeout(timer);
  }, [formData.rawIntent]);

  const handleMissingInfoResponse = (response: string) => {
    // Append context in a way that satisfies the 'includes("visa")' check
    const updatedIntent = formData.rawIntent.trim() + ` (Visa Support: ${response})`;
    
    setFormData((prev: any) => ({
      ...prev,
      rawIntent: updatedIntent
    }));
    setMissingInfo(null);
  };

  const handleGenerateStandardIntent = () => {
    // Simulate AI generating a standard intent description
    const standardIntent = "I would like to hire a Senior Software Engineer based in Germany. The proposed annual gross salary is €80,000. Please let me know if visa sponsorship is required.";
    
    // Set the new intent text. 
    // This will automatically trigger the useEffect to parse and fill the fields below.
    setFormData((prev: any) => ({
      ...prev,
      rawIntent: standardIntent
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center text-accent-700">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Describe your hiring intent</h2>
            <p className="text-slate-500 text-sm">Our AI will automatically extract key details from your description as you type.</p>
          </div>
        </div>

        <div className="relative group">
          <textarea 
            className="w-full h-40 bg-slate-50 border border-slate-200 rounded-xl p-6 text-lg text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-4 focus:ring-primary-600/10 transition-all resize-none placeholder:text-slate-400 hover:border-slate-300"
            placeholder="e.g. I want to hire a Senior Software Engineer in Germany with a salary of €80,000 per year..."
            value={formData.rawIntent}
            onChange={(e) => setFormData((prev: any) => ({...prev, rawIntent: e.target.value}))}
            disabled={isProcessing}
          />
          
          {/* AI Thinking Indicator */}
          <AnimatePresence>
            {isProcessing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center z-10"
              >
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="animate-spin text-primary-600" size={32} />
                  <span className="text-sm font-medium text-slate-600 animate-pulse">Analyzing intent...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Missing Info Prompt */}
          <AnimatePresence>
            {missingInfo && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center p-6 text-center border-2 border-accent-300 z-20"
              >
                <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center text-accent-700 mb-3">
                  <MessageSquare size={20} />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Just one quick question</h3>
                <p className="text-slate-600 mb-6 max-w-sm">{missingInfo}</p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleMissingInfoResponse('Yes')}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                  >
                    Yes, required
                  </button>
                  <button 
                    onClick={() => handleMissingInfoResponse('No')}
                    className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-colors"
                  >
                    No, not needed
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={handleGenerateStandardIntent}
              disabled={isProcessing || !!missingInfo}
              className="text-xs bg-accent-300 hover:bg-accent-400 text-slate-900 px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 shadow-sm disabled:opacity-50"
            >
              <Sparkles size={14} />
              Auto-fill with AI
            </button>
          </div>
        </div>

        {/* Extracted Fields Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 relative">
          {/* Subtle overlay when parsing */}
          <AnimatePresence>
            {isProcessing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/40 backdrop-blur-[1px] z-10 rounded-lg" 
              />
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Role</label>
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm focus-within:border-primary-600 focus-within:ring-2 focus-within:ring-primary-600/10 transition-all">
              <Briefcase size={18} className="text-primary-600" />
              <input 
                type="text" 
                value={formData.role} 
                onChange={e => setFormData((prev: any) => ({...prev, role: e.target.value}))}
                placeholder="Software Engineer"
                className="bg-transparent border-none focus:outline-none w-full text-slate-900 placeholder:text-slate-400 font-medium"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Country</label>
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm focus-within:border-primary-600 focus-within:ring-2 focus-within:ring-primary-600/10 transition-all">
              <MapPin size={18} className="text-primary-600" />
              <input 
                type="text" 
                value={formData.country} 
                onChange={e => setFormData((prev: any) => ({...prev, country: e.target.value}))}
                placeholder="Germany"
                className="bg-transparent border-none focus:outline-none w-full text-slate-900 placeholder:text-slate-400 font-medium"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Annual Salary</label>
            <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm focus-within:border-primary-600 focus-within:ring-2 focus-within:ring-primary-600/10 transition-all">
              <DollarSign size={18} className="text-primary-600" />
              <input 
                type="text" 
                value={formData.salary} 
                onChange={e => setFormData((prev: any) => ({...prev, salary: e.target.value}))}
                placeholder="80,000"
                className="bg-transparent border-none focus:outline-none w-full text-slate-900 placeholder:text-slate-400 font-medium"
              />
              <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded">EUR</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-8 pt-6 border-t border-slate-100">
          <button 
            onClick={onNext}
            className="flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 active:scale-95"
          >
            Calculate Cost
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Step 2: Cost Estimation
const StepCost = ({ onNext, onPrev, formData }: any) => {
  const salary = parseInt(formData.salary?.replace(/,/g, '') || '0');
  const socialSecurity = salary * 0.2;
  const platformFee = 599 * 12;
  const totalCost = salary + socialSecurity + platformFee;

  const marketMin = 75000;
  const marketMax = 95000;
  const isLowSalary = salary > 0 && salary < marketMin;
  const isHighSalary = salary > marketMax;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Cost Card */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-8 shadow-lg shadow-slate-200/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60" />
          
          <h2 className="text-2xl font-bold text-slate-900 mb-8 relative z-10">Total Employer Cost</h2>
          
          <div className="flex items-baseline gap-2 mb-10 relative z-10">
            <span className="text-6xl font-display font-bold text-primary-600 tracking-tight">€{(totalCost).toLocaleString()}</span>
            <span className="text-slate-400 font-medium text-lg">/ year</span>
          </div>

          <div className="space-y-5 relative z-10">
            <CostRow label="Gross Salary" amount={salary} />
            <CostRow label="Social Security (Est. 20%)" amount={socialSecurity} highlight />
            <CostRow label="Platform Fee" amount={platformFee} />
            <div className="h-px bg-slate-100 my-6" />
            <div className="flex justify-between items-center text-lg font-bold">
              <span className="text-slate-900">Total Estimated Cost</span>
              <span className="text-primary-600 bg-primary-50 px-3 py-1 rounded-lg">€{totalCost.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Insight Card */}
        <div className="space-y-4">
          <div className={`bg-white border rounded-xl p-6 shadow-sm transition-colors ${
            isLowSalary ? 'border-amber-200 bg-amber-50' : 'border-slate-200'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg border ${
                isLowSalary ? 'bg-amber-100 text-amber-600 border-amber-200' : 'bg-green-50 text-green-600 border-green-100'
              }`}>
                {isLowSalary ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
              </div>
              <h3 className={`font-bold ${isLowSalary ? 'text-amber-900' : 'text-slate-900'}`}>
                {isLowSalary ? 'Below Market Rate' : 'Market Rate Check'}
              </h3>
            </div>
            <p className={`text-sm leading-relaxed ${isLowSalary ? 'text-amber-800' : 'text-slate-600'}`}>
              {isLowSalary ? (
                <>
                  The salary of <strong>€{salary.toLocaleString()}</strong> is below the market range for a Senior Software Engineer in Germany (€75k - €95k). Consider increasing to at least <strong>€75,000</strong> to attract top talent.
                </>
              ) : (
                <>
                  The salary of <span className="text-slate-900 font-bold">€{salary.toLocaleString()}</span> is within the standard range for a Senior Software Engineer in Germany (€75k - €95k).
                </>
              )}
            </p>
            
            {/* Salary Range Visualization */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-medium text-slate-500 mb-2">
                <span>€50k</span>
                <span>€120k</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full relative overflow-hidden">
                {/* Market Range Zone */}
                <div className="absolute top-0 bottom-0 left-[35%] w-[29%] bg-green-200/50" />
                {/* Current Salary Marker */}
                <div 
                  className={`absolute top-0 bottom-0 w-1 rounded-full transition-all duration-500 ${
                    isLowSalary ? 'bg-amber-500' : 'bg-primary-600'
                  }`}
                  style={{ left: `${Math.min(Math.max((salary - 50000) / 70000 * 100, 0), 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span className="invisible">Min</span>
                <span className="text-green-600 font-medium">Market Range (€75k - €95k)</span>
                <span className="invisible">Max</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
                <Briefcase size={20} />
              </div>
              <h3 className="font-bold text-slate-900">13th Month Salary</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              In Germany, a 13th-month salary is customary but not mandatory. This estimation assumes 12 monthly payments.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={onPrev} className="text-slate-500 hover:text-slate-900 font-medium px-6 py-3 transition-colors">
          Back
        </button>
        <button 
          onClick={onNext}
          className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 flex items-center gap-2 active:scale-95"
        >
          Continue to Details
          <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  );
};

const CostRow = ({ label, amount, highlight = false }: { label: string, amount: number, highlight?: boolean }) => (
  <div className="flex justify-between items-center group">
    <span className={`text-sm font-medium ${highlight ? 'text-primary-700' : 'text-slate-500'} group-hover:text-slate-900 transition-colors`}>{label}</span>
    <span className={`font-mono font-semibold ${highlight ? 'text-primary-600' : 'text-slate-700'}`}>
      €{amount.toLocaleString()}
    </span>
  </div>
);

// Step 3: Candidate Details
const StepDetails = ({ onNext, onPrev, formData, setFormData }: any) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulate Resume Parsing
    setTimeout(() => {
      setFormData({
        ...formData,
        resumeFile: file,
        name: 'Alex Morgan',
        email: 'alex.morgan@example.com'
      });
      setIsUploading(false);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-10 shadow-lg shadow-slate-200/50"
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-8">Candidate Information</h2>
      
      {/* Resume Upload Area */}
      <div className="mb-8">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Resume / CV (Optional)</label>
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-primary-500 hover:bg-primary-50 transition-all cursor-pointer relative group">
          <input 
            type="file" 
            accept=".pdf,.doc,.docx"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center gap-2">
            {isUploading ? (
              <Loader2 className="animate-spin text-primary-600" size={32} />
            ) : formData.resumeFile ? (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle size={24} />
                <span className="font-medium">{formData.resumeFile.name} uploaded</span>
              </div>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                  <UploadCloud size={24} />
                </div>
                <p className="text-slate-600 font-medium">Click to upload or drag and drop</p>
                <p className="text-slate-400 text-sm">PDF, DOCX up to 10MB. We'll auto-fill details.</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
          <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3 focus-within:border-primary-600 focus-within:ring-4 focus-within:ring-primary-600/10 transition-all hover:border-slate-300 shadow-sm">
            <User size={18} className="text-slate-400" />
            <input 
              type="text" 
              className="bg-transparent border-none focus:outline-none w-full text-slate-900 placeholder:text-slate-400 font-medium"
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
          <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3 focus-within:border-primary-600 focus-within:ring-4 focus-within:ring-primary-600/10 transition-all hover:border-slate-300 shadow-sm">
            <span className="text-slate-400 text-sm font-bold">@</span>
            <input 
              type="email" 
              className="bg-transparent border-none focus:outline-none w-full text-slate-900 placeholder:text-slate-400 font-medium"
              placeholder="john.doe@example.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Start Date</label>
          <input 
            type="date" 
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-4 focus:ring-primary-600/10 transition-all shadow-sm font-medium"
            value={formData.startDate}
            onChange={e => setFormData({...formData, startDate: e.target.value})}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Probation Period</label>
          <div className="relative">
            <select className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-primary-600 focus:ring-4 focus:ring-primary-600/10 transition-all appearance-none shadow-sm font-medium">
              <option>3 Months</option>
              <option>6 Months (Standard in DE)</option>
              <option>No Probation</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <ChevronRight size={16} className="rotate-90" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-12 pt-8 border-t border-slate-100">
        <button onClick={onPrev} className="text-slate-500 hover:text-slate-900 font-medium px-6 py-3 transition-colors">Back</button>
        <button 
          onClick={onNext}
          className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 flex items-center gap-2 active:scale-95"
        >
          Run Compliance Check
          <ShieldCheck size={18} />
        </button>
      </div>
    </motion.div>
  );
};

// Step 4: Compliance Check
const StepCompliance = ({ onNext, onPrev }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 gap-4">
        <ComplianceItem 
          status="success"
          title="Minimum Wage Check"
          description="Proposed salary is significantly above the national minimum wage for Germany."
        />
        <ComplianceItem 
          status="warning"
          title="Visa Requirements"
          description="Candidate is a non-EU citizen. Blue Card application required (Est. 4-6 weeks)."
        />
        <ComplianceItem 
          status="success"
          title="Vacation Entitlement"
          description="Standard 25 days vacation complies with German Federal Leave Act."
        />
        <ComplianceItem 
          status="info"
          title="Notice Period"
          description="Statutory notice period of 4 weeks to the 15th or end of calendar month applies."
        />
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={onPrev} className="text-slate-500 hover:text-slate-900 font-medium px-6 py-3 transition-colors">Back</button>
        <button 
          onClick={onNext}
          className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 active:scale-95 flex items-center gap-2"
        >
          Generate Contract
          <FileText size={18} />
        </button>
      </div>
    </motion.div>
  );
};

const ComplianceItem = ({ status, title, description }: { status: 'success' | 'warning' | 'error' | 'info', title: string, description: string }) => {
  const styles = {
    success: { bg: 'bg-green-50', border: 'border-green-100', text: 'text-green-700', iconBg: 'bg-green-100', icon: CheckCircle },
    warning: { bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-700', iconBg: 'bg-amber-100', icon: AlertCircle },
    error: { bg: 'bg-red-50', border: 'border-red-100', text: 'text-red-700', iconBg: 'bg-red-100', icon: AlertCircle },
    info: { bg: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-700', iconBg: 'bg-blue-100', icon: Sparkles },
  };

  const Style = styles[status];
  const Icon = Style.icon;

  return (
    <div className={`flex items-start gap-4 p-6 rounded-xl border ${Style.bg} ${Style.border} shadow-sm`}>
      <div className={`mt-0.5 p-2 rounded-lg ${Style.iconBg} ${Style.text}`}>
        <Icon size={20} />
      </div>
      <div>
        <h4 className={`font-bold text-base mb-1 text-slate-900`}>{title}</h4>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// Step 5: Contract Preview
const StepContract = ({ onPrev }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-[700px] flex gap-8"
    >
      {/* PDF Preview Mockup */}
      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden relative group">
        <div className="h-full overflow-y-auto p-16 text-slate-800 space-y-8 font-serif bg-white">
          <div className="flex justify-between items-start border-b border-slate-100 pb-10 mb-8">
            <h1 className="text-3xl font-bold font-sans text-slate-900">Employment Contract</h1>
            <div className="text-right text-sm text-slate-500 font-sans">
              <p className="font-bold text-slate-900">Ref: DE-2024-001</p>
              <p>Date: March 17, 2026</p>
            </div>
          </div>
          
          <p className="leading-loose text-lg">
            This Employment Contract (the "Agreement") is made and entered into by and between <strong>ButterAI Germany GmbH</strong> (the "Employer") and <strong>John Doe</strong> (the "Employee").
          </p>

          <div>
            <h3 className="text-lg font-bold mt-8 mb-3 font-sans text-slate-900">1. Position and Duties</h3>
            <p className="leading-loose">
              The Employee is employed as <strong>Senior Software Engineer</strong>. The Employee shall perform such duties as are customarily associated with such position and as may be assigned by the Employer from time to time.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mt-8 mb-3 font-sans text-slate-900">2. Compensation</h3>
            <p className="leading-loose">
              The Employee shall receive a gross annual salary of <strong>€80,000</strong>, payable in 12 equal monthly installments.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mt-8 mb-3 font-sans text-slate-900">3. Probationary Period</h3>
            <p className="leading-loose">
              The first six (6) months of employment shall constitute a probationary period. During this period, the employment may be terminated by either party with two weeks' notice.
            </p>
          </div>
          
          {/* Blur effect for bottom content */}
          <div className="h-40 bg-gradient-to-t from-white to-transparent mt-12" />
        </div>
      </div>

      {/* Actions Sidebar */}
      <div className="w-80 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <div className="w-1 h-5 bg-primary-600 rounded-full" />
            Contract Actions
          </h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between px-5 py-3.5 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 active:scale-95">
              <span>Send for Signature</span>
              <ArrowRight size={18} />
            </button>
            <button className="w-full flex items-center justify-between px-5 py-3.5 bg-white text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors border border-slate-200 hover:border-slate-300 shadow-sm active:scale-95">
              <span>Download Draft</span>
              <FileText size={18} />
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <div className="w-1 h-5 bg-accent-400 rounded-full" />
            Key Terms Summary
          </h3>
          <ul className="space-y-4 text-sm">
            <li className="flex justify-between items-center pb-3 border-b border-slate-50">
              <span className="text-slate-500 font-medium">Start Date</span>
              <span className="text-slate-900 font-bold bg-slate-50 px-2 py-1 rounded">May 1, 2026</span>
            </li>
            <li className="flex justify-between items-center pb-3 border-b border-slate-50">
              <span className="text-slate-500 font-medium">Notice Period</span>
              <span className="text-slate-900 font-bold bg-slate-50 px-2 py-1 rounded">3 Months</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Vacation</span>
              <span className="text-slate-900 font-bold bg-slate-50 px-2 py-1 rounded">25 Days</span>
            </li>
          </ul>
        </div>
        
        <button onClick={onPrev} className="w-full text-slate-400 hover:text-slate-600 text-sm font-medium py-2 transition-colors">
          Back to Compliance Check
        </button>
      </div>
    </motion.div>
  );
};

export default OnboardingPage;
