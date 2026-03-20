import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Sparkles, Send, MapPin, FileUser, CheckCircle2 } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  artifact?: 'projects' | 'resume' | 'submit';
}

interface ChatStreamProps {
  initialIntent: string;
  onUpdateData?: (data: any) => void;
}

const ProjectSelectionArtifact = () => (
  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-4 mt-2">
    <div className="p-4 bg-white border-2 border-primary-500 rounded-xl w-48 shadow-sm cursor-pointer relative overflow-hidden">
      <div className="absolute top-0 right-0 w-8 h-8 flex items-start justify-end p-1.5">
        <CheckCircle2 size={16} className="text-primary-600" />
      </div>
      <MapPin size={20} className="text-primary-600 mb-2" />
      <h4 className="font-bold text-slate-800 text-sm">Project Alpha</h4>
      <p className="text-xs text-slate-500 mt-1">APAC Tech Hub</p>
    </div>
    <div className="p-4 bg-slate-50 border-2 border-transparent hover:border-slate-200 rounded-xl w-48 cursor-pointer transition-colors">
      <MapPin size={20} className="text-slate-400 mb-2" />
      <h4 className="font-bold text-slate-800 text-sm">Project Beta</h4>
      <p className="text-xs text-slate-500 mt-1">SGP Marketing Team</p>
    </div>
  </motion.div>
);

const ResumeConfirmArtifact = () => (
  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-2 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md w-[450px]">
    <div className="bg-primary-50 p-4 border-b border-primary-100 flex items-center gap-2">
      <FileUser size={18} className="text-primary-600" />
      <span className="font-bold text-primary-900 text-sm">Parsed Resume Data</span>
      <span className="ml-auto text-xs bg-white text-primary-600 px-2 py-0.5 rounded-full border border-primary-100 font-medium">Auto-extracted</span>
    </div>
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-xs text-slate-500 font-medium w-24">Candidate Name</label>
        <input type="text" defaultValue="Alex Morgan" className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-primary-500" />
      </div>
      <div className="flex items-center justify-between">
        <label className="text-xs text-slate-500 font-medium w-24">Email Address</label>
        <input type="email" defaultValue="alex.m@example.com" className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-primary-500" />
      </div>
      <div className="flex items-center justify-between">
        <label className="text-xs text-slate-500 font-medium w-24">Position</label>
        <input type="text" defaultValue="Senior Engineer" className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-primary-500" />
      </div>
    </div>
  </motion.div>
);

const ConfirmSubmitArtifact = ({ onConfirm }: { onConfirm: () => void }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 bg-white border border-primary-100 rounded-2xl p-6 shadow-lg shadow-primary-500/10 w-[450px]">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
        <CheckCircle2 size={20} className="text-emerald-600" />
      </div>
      <div>
        <h4 className="font-bold text-slate-900">Ready for Execution</h4>
        <p className="text-xs text-slate-500">All required parameters have been collected.</p>
      </div>
    </div>
    <button 
      onClick={onConfirm}
      className="w-full py-3.5 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 shadow-[0_4px_20px_-4px_rgba(99,102,241,0.5)] transition-all active:scale-95 flex items-center justify-center gap-2 group"
    >
      <Sparkles size={18} className="group-hover:scale-110 transition-transform" /> Confirm & Submit Order
    </button>
  </motion.div>
);

const ChatStream: React.FC<ChatStreamProps> = ({ initialIntent, onUpdateData }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('我想下个月在新加坡招一个新员工Alex。另外Sarah签证是不是快到期了麻烦续签一下。顺便帮我把三月份的全球工资也跑了。');
  const [isTyping, setIsTyping] = useState(false);
  const [chatStep, setChatStep] = useState(0); 
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const userText = inputValue;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userText }]);
    setInputValue('');
    setIsTyping(true);

    if (chatStep === 0) {
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: "收到！您正在并行处理多项核心业务。为了确保信息聚焦与安全防混淆，我已运用 **AI Thread Forking (智能拆分)** 为您开辟了多条专属工作流：\n\n🛡️ **1. Sarah 的签证续签**：检测到过期高风险，已建立加急处理通道 👉 `[点击前往审核]`\n💰 **2. 3 月份全球发薪**：涉及大额财务审批，账单树已就绪 👉 `[前往 Payroll 审计流]`\n\n🎯 **当前窗口聚焦：新员工 Alex 入职 (EoR)**\n我们在当前页面先专注解决 Alex 的入职。我已经在右侧的 **Artifact 画布** 中为您钉注了基础入职表单（候选人与国家等核心参数已自动提取）。\n为了推进流程，请问他将归属哪个业务项目 (Project)？并且你们约定的年薪 (Annual Salary) 是多少？\n（您可以用文字告诉我，也可以直接在下方快捷卡片上点选项目）",
          artifact: 'projects' as any
        }]);
        onUpdateData?.({ serviceModule: 'EoR Onboarding', location: 'Singapore', candidateName: 'Alex Morgan' });
        setTimeout(() => setInputValue("让他加入 Project Alpha 吧，年薪定在 100k SGD，附加一个带薪年假20天的备注。"), 1000);
        setChatStep(1);
      }, 2500);

    } else if (chatStep === 1) {
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: "没问题，年薪与备注已实时更新到右侧的产物画板中！\n\n入职的基础参数皆已收集就绪。此时右侧已生成终态的 ** Confirm & Submit Order ** 交互卡片。\n如果您确认无误，请在聊天的最后直接点击一键发车，我会立刻将此入职订单路由至新加坡的服务交付中台（SD）。",
          artifact: 'submit' as any
        }]);
        onUpdateData?.({ project: 'Project Alpha', salary: '100k SGD', visaStatus: 'Employment Pass Required', remarks: '20 days Paid Annual Leave' });
        setChatStep(2);
      }, 2000);

    } else {
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: "好的，我已经记录了。"
        }]);
      }, 1000);
    }
  };

  const handleSimulateSubmit = () => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'user',
      content: "确认提交该订单"
    }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: "🎉 订单已成功提交至您的专属 Service Delivery 专家！\n您可以在左侧的 **Operations Timeline** 菜单中实时追踪接下来的入职办理进度。"
      }]);
      onUpdateData?.({ status: 'assigned' });
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto w-full relative">
      <div className="flex-1 overflow-y-auto p-8 space-y-8 pb-32">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-slate-100 text-slate-600' : 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
              }`}>
                {msg.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
              </div>

              <div className={`flex flex-col gap-3 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                {msg.content && (
                  <div className={`px-6 py-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' ? 'bg-slate-100 text-slate-900 rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-none'
                  }`}>
                    {msg.content.split('\n').map((line, i) => (
                        <p key={i} dangerouslySetInnerHTML={{__html: line.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/`(.*?)`/g, '<code class="bg-slate-100 px-1 rounded">$1</code>')}} />
                    ))}
                  </div>
                )}
                
                {msg.artifact === 'projects' && <ProjectSelectionArtifact />}
                {msg.artifact === 'resume' && <ResumeConfirmArtifact />}
                {msg.artifact === 'submit' && <ConfirmSubmitArtifact onConfirm={handleSimulateSubmit} />}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-primary-600/20">
               <Sparkles size={18} />
             </div>
             <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-5 py-4 flex items-center gap-2 shadow-sm">
               <span className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '0ms' }} />
               <span className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '150ms' }} />
               <span className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '300ms' }} />
             </div>
           </motion.div>
         )}
         <div ref={messagesEndRef} />
      </div>

      <div className="absolute bottom-8 left-8 right-8">
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.1)] border border-slate-200 p-2 flex items-end">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="等待用户输入或点击发送..."
            className="w-full bg-transparent border-none focus:outline-none focus:ring-0 resize-none p-4 text-slate-900 placeholder:text-slate-400 text-base min-h-[60px] max-h-[150px]"
            rows={1}
          />
          <div className="shrink-0 p-2">
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all disabled:opacity-50 shadow-md active:scale-95"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatStream;