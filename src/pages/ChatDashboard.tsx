import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Avatar from '../components/Avatar';
import { generateChatResponse } from '../lib/gemini';
import { Menu, Bell, Send, Mic, Paperclip } from 'lucide-react';

export default function ChatDashboard() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: "Hello! I'm Aurora. I've analyzed your calendar and emails. You have a project deadline approaching this Friday. How can I help you navigate your thoughts today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    // The first message is the local greeting, not part of the model conversation.
    const history = messages.slice(1);
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const response = await generateChatResponse(userMessage, history);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-dark text-slate-100 font-display relative">
      {/* Top App Bar */}
      <header className="flex items-center justify-between p-4 pb-2 z-10 glass-card sticky top-0 border-b border-white/5">
        <div className="flex items-center gap-3">
          <button className="text-slate-100 p-2 rounded-full hover:bg-white/10 transition-colors md:hidden">
            <Menu size={24} />
          </button>
          <h2 className="text-white text-xl font-bold leading-tight tracking-tight">Aurora</h2>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button className="flex items-center justify-center rounded-full h-10 w-10 text-white hover:bg-white/10 transition-colors relative">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border border-background-dark"></span>
          </button>
          <Avatar name={user?.displayName} src={user?.photoURL} className="w-9 h-9 text-sm border border-white/20" />
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 scroll-smooth z-0">
        <div className="flex justify-center my-2">
          <span className="text-xs font-medium text-slate-400 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">Today, 10:23 AM</span>
        </div>

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end group' : 'group'}`}>
            {msg.role === 'model' && (
              <div className="bg-primary/20 rounded-full w-10 h-10 shrink-0 border border-white/10 shadow-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">psychology</span>
              </div>
            )}
            <div className={`flex flex-col gap-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              {msg.role === 'model' && <span className="text-slate-400 text-xs font-medium ml-1">Aurora</span>}
              <div className={`p-4 rounded-2xl shadow-sm relative overflow-hidden ${
                msg.role === 'user' 
                  ? 'rounded-br-none bg-primary text-white shadow-primary/20' 
                  : 'rounded-bl-none glass-card text-slate-100'
              }`}>
                <p className="relative z-10 text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex items-end gap-3 group">
            <div className="bg-primary/20 rounded-full w-10 h-10 shrink-0 border border-white/10 shadow-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">psychology</span>
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-none glass-card flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Bottom Input Area */}
      <footer className="p-4 pt-2 z-10 glass-card border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative group">
            <div className="flex w-full items-center rounded-xl bg-black/40 border border-white/10 focus-within:border-primary/50 transition-colors relative z-10 shadow-inner">
              <button className="p-3 text-slate-400 hover:text-white transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">add_circle</span>
              </button>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..." 
                className="bg-transparent border-none text-white text-base w-full focus:ring-0 placeholder:text-slate-500 h-12 py-3 pl-0 outline-none" 
              />
              <button className="p-3 text-slate-400 hover:text-white transition-colors flex items-center justify-center">
                <Paperclip size={20} />
              </button>
            </div>
          </div>
          <button onClick={handleSend} disabled={loading} className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shrink-0 disabled:opacity-50">
            <Send size={20} className="translate-x-0.5" />
          </button>
        </div>
        <div className="flex justify-center mt-3 gap-8">
          <button className="text-slate-500 hover:text-primary transition-colors flex flex-col items-center gap-1">
            <Mic size={24} />
          </button>
        </div>
      </footer>
    </div>
  );
}
