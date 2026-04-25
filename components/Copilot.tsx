import React, { useState, useRef, useEffect } from 'react';
import { useJobs } from '../context/JobContext';
import { generateUUID } from '../utils';
import { askBusinessCopilot } from '../services/geminiService';
import { MessageSquare, X, Send, Sparkles, Bot, Calendar, DollarSign, Trash2 } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

const Copilot: React.FC = () => {
  const { jobs, expenses, settings, getJobStats } = useJobs();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('jobmow_copilot_messages');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
      } catch (e) {
        return [{
          id: '1',
          sender: 'ai',
          text: "Hi! I'm your JobMow Copilot. Ask me about your schedule, revenue, or expenses!",
          timestamp: new Date()
        }];
      }
    }
    return [{
      id: '1',
      sender: 'ai',
      text: "Hi! I'm your JobMow Copilot. Ask me about your schedule, revenue, or expenses!",
      timestamp: new Date()
    }];
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    localStorage.setItem('jobmow_copilot_messages', JSON.stringify(messages));
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const QUICK_PROMPTS = [
    { label: "Weekly Summary", icon: <Calendar size={14} />, prompt: "Give me a summary of my jobs for this week in a table." },
    { label: "Profit Report", icon: <DollarSign size={14} />, prompt: "What is my net profit so far, taking expenses into account?" },
    { label: "Draft Invoice Email", icon: <Bot size={14} />, prompt: "Draft a friendly invoice email for a completed job." },
  ];

  const handleSend = async (textToSend: string = input) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: generateUUID(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const stats = getJobStats();
      const responseText = await askBusinessCopilot(userMsg.text, {
        jobs,
        expenses,
        settings,
        stats,
        currentTime: new Date().toLocaleString()
      });

      const aiMsg: Message = {
        id: generateUUID(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: generateUUID(),
        sender: 'ai',
        text: "I'm sorry, I'm having trouble thinking right now. Please check your API key or connection.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Clear chat history?")) {
      setMessages([{
        id: generateUUID(),
        sender: 'ai',
        text: "History cleared. How can I help you now?",
        timestamp: new Date()
      }]);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-slate-900/90 backdrop-blur-md hover:bg-slate-800 text-white p-4 rounded-full shadow-xl shadow-lawn-900/20 transition-all hover:scale-110 flex items-center justify-center group border border-white/10"
        aria-label="Open Business Copilot"
      >
        <Sparkles size={24} className="group-hover:text-yellow-300 transition-colors animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[420px] h-[600px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col border border-slate-200/50 animate-in slide-in-from-bottom-10 fade-in duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-4 rounded-t-2xl flex justify-between items-center shadow-lg border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-lawn-500/20 p-2 rounded-xl border border-lawn-500/30">
            <Bot size={20} className="text-lawn-400" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight text-white">JobMow Copilot</h3>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-[10px] text-slate-400 font-medium font-mono uppercase tracking-tighter">AI Analysis Active</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearHistory}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Clear History"
            aria-label="Clear chat history"
          >
            <Trash2 size={16} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close Copilot"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 custom-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed shadow-sm transform transition-all hover:scale-[1.01] ${msg.sender === 'user'
                ? 'bg-gradient-to-br from-lawn-600 to-lawn-700 text-white rounded-br-none'
                : 'bg-white text-slate-700 border border-slate-200/50 rounded-bl-none'
                }`}
            >
              <div className="prose prose-sm prose-slate max-w-none whitespace-pre-wrap">
                {msg.text}
              </div>
              <div className={`text-[9px] mt-1.5 font-medium opacity-60 ${msg.sender === 'user' ? 'text-lawn-50 text-right' : 'text-slate-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {messages.length < 3 && !isLoading && (
          <div className="pt-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1 ml-1 text-center">Quick Suggestions</p>
            <div className="grid grid-cols-1 gap-2">
              {QUICK_PROMPTS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(item.prompt)}
                  className="flex items-center gap-3 px-4 py-3 bg-white hover:bg-lawn-50 border border-slate-200 hover:border-lawn-200 rounded-xl text-xs font-semibold text-slate-600 hover:text-lawn-700 transition-all text-left shadow-sm group"
                >
                  <span className="p-1.5 bg-slate-100 group-hover:bg-lawn-100 rounded-lg text-slate-500 group-hover:text-lawn-600 transition-colors">
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-bl-none border border-slate-200/50 shadow-sm flex items-center gap-3 text-slate-500 text-[13px] font-medium">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-lawn-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-lawn-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-lawn-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
              Analyzing business data...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 rounded-b-2xl">
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative group"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about your business..."
            className="w-full pl-4 pr-12 py-3.5 bg-slate-100/50 border border-slate-200 focus:bg-white focus:border-lawn-500 focus:ring-4 focus:ring-lawn-500/10 rounded-xl outline-none text-sm transition-all placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-2 bg-gradient-to-br from-lawn-500 to-lawn-700 text-white rounded-lg hover:shadow-lg hover:shadow-lawn-500/30 disabled:opacity-50 disabled:grayscale transition-all active:scale-95"
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 mt-3 font-medium">
          Powered by Gemini AI • Insights are generated from your live data
        </p>
      </div>
    </div>
  );
};

export default Copilot;