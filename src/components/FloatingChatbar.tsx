import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Paperclip, Mic, Send } from 'lucide-react';

interface FloatingChatbarProps {
  onSend: (intent: string) => void;
  placeholder?: string;
}

const FloatingChatbar: React.FC<FloatingChatbarProps> = ({ onSend, placeholder }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim()) {
      onSend(inputValue);
      setInputValue('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-8 z-50 group"
    >
      <div className="absolute -inset-1.5 mx-8 bg-gradient-to-r from-primary-600/30 to-indigo-400/30 rounded-3xl blur-md opacity-20 group-focus-within:opacity-100 transition duration-500 pointer-events-none" />
      <div className="relative bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-slate-200/80 p-2 pl-4 flex items-end overflow-hidden">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder={placeholder || "Ask ButterAI to clarify, act, or deeply analyze what you see here..."}
          className="w-full bg-transparent border-none focus:outline-none focus:ring-0 resize-none py-4 text-slate-900 placeholder:text-slate-400/80 text-lg min-h-[64px] max-h-[160px] font-medium"
          rows={1}
        />
        <div className="shrink-0 p-2 flex items-center gap-1 border-l border-slate-200 ml-2">
          <button
            className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
            title="Attach File"
          >
            <Paperclip size={20} />
          </button>
          <button
            className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
            title="Voice Input"
          >
            <Mic size={20} />
          </button>
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="p-3 ml-1 bg-slate-900 text-white rounded-xl hover:bg-primary-600 transition-all disabled:opacity-30 disabled:hover:bg-slate-900 shadow-md active:scale-95"
          >
            <Send size={20} className="ml-0.5" />
          </button>
        </div>
      </div>
      <div className="absolute -bottom-6 left-0 right-0 text-center pointer-events-none">
        <span className="text-xs text-slate-500 font-medium tracking-wide drop-shadow-sm">AI Copilot is continuously monitoring your active context.</span>
      </div>
    </motion.div>
  );
};

export default FloatingChatbar;
