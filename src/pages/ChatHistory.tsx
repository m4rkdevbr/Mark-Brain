import { ArrowLeft, MoreVertical, Search, Brain, Code, Sparkles, PenTool } from 'lucide-react';

export default function ChatHistory() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto border-x border-glass-border pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-6 justify-between border-b border-glass-border">
        <button className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-slate-100 text-xl font-bold tracking-tight">Chat History</h1>
        <button className="flex size-10 items-center justify-center rounded-xl bg-white/5 text-slate-400">
          <MoreVertical size={20} />
        </button>
      </header>

      {/* Search Section */}
      <div className="px-6 py-6">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search your memories..." 
            className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-glass-border rounded-2xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none"
          />
        </div>
      </div>

      {/* Scrollable Content */}
      <main className="flex-1 px-6">
        {/* Today Group */}
        <section className="mb-8">
          <h3 className="text-primary text-xs font-bold uppercase tracking-widest mb-4 px-1 opacity-80">Today</h3>
          <div className="space-y-3">
            {/* History Item 1 */}
            <div className="glass-card p-4 rounded-2xl flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <Brain size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-slate-100 font-semibold truncate group-hover:text-primary transition-colors">Project Organization</h4>
                  <span className="text-[10px] text-slate-500 font-medium">14:20</span>
                </div>
                <p className="text-slate-400 text-sm line-clamp-1">Can you help me outline the structure for the new Aurora app modules?</p>
              </div>
            </div>

            {/* History Item 2 */}
            <div className="glass-card p-4 rounded-2xl flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-aurora-purple/20 text-aurora-purple">
                <Code size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-slate-100 font-semibold truncate group-hover:text-aurora-purple transition-colors">Data Analysis Script</h4>
                  <span className="text-[10px] text-slate-500 font-medium">09:15</span>
                </div>
                <p className="text-slate-400 text-sm line-clamp-1">Here is the Python script to normalize the dataset...</p>
              </div>
            </div>
          </div>
        </section>

        {/* Yesterday Group */}
        <section className="mb-8">
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 px-1">Yesterday</h3>
          <div className="space-y-3">
            <div className="glass-card p-4 rounded-2xl flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-aurora-blue/20 text-aurora-blue">
                <Sparkles size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-slate-100 font-semibold truncate">Creative Brainstorm</h4>
                  <span className="text-[10px] text-slate-500 font-medium">Yesterday</span>
                </div>
                <p className="text-slate-400 text-sm line-clamp-1">Generating 10 unique names for the new AI startup based on space themes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Earlier this week Group */}
        <section>
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 px-1">Last Week</h3>
          <div className="space-y-3">
            <div className="glass-card p-4 rounded-2xl flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-400">
                <PenTool size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-slate-100 font-semibold truncate">Writing Assistant</h4>
                  <span className="text-[10px] text-slate-500 font-medium">May 12</span>
                </div>
                <p className="text-slate-400 text-sm line-clamp-1">Please proofread the following article about Glassmorphism in UI design.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Status Widget */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md z-40 flex justify-center mb-4 px-6 md:hidden">
        <div className="glass-card px-4 py-2 rounded-full flex items-center gap-2 border-primary/20">
          <div className="size-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
          <span className="text-[10px] font-bold tracking-tight text-slate-300 uppercase">Cérebro Criativo: Conectado ✅</span>
        </div>
      </div>
    </div>
  );
}
