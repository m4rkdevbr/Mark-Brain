import { Search, FolderOpen, Heart, Terminal, FileText, Coffee, Code, Trash2, RefreshCw, Brain } from 'lucide-react';

export default function Memory() {
  return (
    <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden pb-32">
      {/* Top Bar */}
      <div className="flex items-center p-6 justify-between sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-2xl">auto_awesome</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight">Memory</h2>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-slate-800/50 hover:bg-primary/20 transition-colors">
          <Search size={20} />
        </button>
      </div>

      {/* Summary Section */}
      <div className="flex gap-4 px-6 py-4">
        <div className="flex-1 flex flex-col gap-1 rounded-xl p-5 glass-card">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Memories Stored</p>
          <p className="text-2xl font-bold text-primary dark:text-slate-100">1,284</p>
        </div>
        <div className="flex-1 flex flex-col gap-1 rounded-xl p-5 glass-card">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Last Sync</p>
          <p className="text-xl font-bold dark:text-slate-100 mt-1">Oct 24, 2023</p>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">Categories</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <button className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white">
            <FolderOpen size={18} />
            Projects
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-full glass-card px-5 text-sm font-medium hover:bg-primary/20 transition-colors">
            <Heart size={18} />
            Personal
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-full glass-card px-5 text-sm font-medium hover:bg-primary/20 transition-colors">
            <Terminal size={18} />
            Technical
          </button>
        </div>
      </div>

      {/* Memory Feed */}
      <div className="px-6 space-y-4">
        {/* Memory Item 1 */}
        <div className="glass-card rounded-xl p-5 space-y-3 relative group">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <FileText className="text-primary" size={16} />
              <h4 className="font-bold text-lg">Project Nebula UI</h4>
            </div>
            <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold uppercase">Active</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
            Design system based on Aurora Borealis palette. Uses frosted glass effects and high corner radii for a modern aesthetic.
          </p>
          <div className="flex gap-3 pt-2">
            <button className="flex-1 text-xs font-bold py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all uppercase tracking-tighter">View Details</button>
            <button className="size-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all">
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {/* Memory Item 2 */}
        <div className="glass-card rounded-xl p-5 space-y-3 relative group">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <Coffee className="text-primary" size={16} />
              <h4 className="font-bold text-lg">Morning Routine</h4>
            </div>
            <span className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full font-bold uppercase">Preference</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
            User prefers double espresso with a dash of oat milk at 7:30 AM. Avoids news summaries before 8:00 AM.
          </p>
          <div className="flex gap-3 pt-2">
            <button className="flex-1 text-xs font-bold py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all uppercase tracking-tighter">View Details</button>
            <button className="size-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all">
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {/* Memory Item 3 */}
        <div className="glass-card rounded-xl p-5 space-y-3 relative group">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <Code className="text-primary" size={16} />
              <h4 className="font-bold text-lg">Tailwind Config</h4>
            </div>
            <span className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full font-bold uppercase">Technical</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
            Reference for custom border-radius configuration using 'xl': '1.5rem' to maintain brand consistency across all UI components.
          </p>
          <div className="flex gap-3 pt-2">
            <button className="flex-1 text-xs font-bold py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all uppercase tracking-tighter">View Details</button>
            <button className="size-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Status Widget */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-[380px] z-30 md:hidden">
        <div className="glass-card border-primary/30 rounded-full py-3 px-6 flex items-center justify-between shadow-2xl shadow-primary/20">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Brain className="text-primary" size={20} />
              <div className="absolute -top-1 -right-1 size-2.5 bg-green-500 rounded-full border-2 border-background-dark"></div>
            </div>
            <p className="text-sm font-semibold tracking-tight">Cérebro Criativo: <span className="text-green-400">Conectado</span></p>
          </div>
          <RefreshCw className="text-slate-500" size={16} />
        </div>
      </div>
    </div>
  );
}
