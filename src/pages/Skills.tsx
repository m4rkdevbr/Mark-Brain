import { ArrowLeft, Plus, Search, Brain, Zap, Settings, Play, MoreVertical, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Skills() {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-lg mx-auto overflow-x-hidden border-x border-white/5 shadow-2xl pb-24">
      {/* Header */}
      <header className="flex items-center p-6 justify-between sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
        <button className="flex size-10 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
          <ArrowLeft className="text-slate-100" size={20} />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">Skills & Workflows</h1>
        <Link to="/skills/new" className="flex size-10 items-center justify-center rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
          <Plus size={20} />
        </Link>
      </header>

      {/* Search & Filter */}
      <div className="px-6 py-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search skills..." 
            className="block w-full pl-12 pr-4 py-3.5 bg-white/5 border border-glass-border rounded-2xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-2 flex gap-4 border-b border-white/5">
        <button className="text-sm font-bold text-primary border-b-2 border-primary pb-2 px-1">Active Skills</button>
        <button className="text-sm font-medium text-slate-400 hover:text-slate-200 pb-2 px-1 transition-colors">Workflows</button>
        <button className="text-sm font-medium text-slate-400 hover:text-slate-200 pb-2 px-1 transition-colors">Library</button>
      </div>

      {/* Skills List */}
      <div className="flex flex-col gap-4 px-6 py-6">
        {/* Skill 1 */}
        <div className="glass-card rounded-2xl p-5 flex flex-col gap-4 group hover:border-primary/40 transition-all cursor-pointer">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-xl bg-gradient-to-br from-primary to-aurora-purple p-0.5">
                <div className="w-full h-full rounded-[10px] bg-background-dark flex items-center justify-center">
                  <Brain className="text-primary" size={20} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-slate-100 group-hover:text-primary transition-colors">Code Reviewer</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                  <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-wider">Active</span>
                </div>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
            Analyzes pull requests for security vulnerabilities, performance issues, and style guide adherence.
          </p>
          <div className="flex gap-2 pt-2 border-t border-white/5">
            <button className="flex-1 py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-1">
              <Play size={14} /> Run Now
            </button>
            <Link to="/skills/1" className="px-4 py-2 bg-white/5 text-slate-300 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors flex items-center justify-center">
              <Settings size={14} />
            </Link>
          </div>
        </div>

        {/* Skill 2 */}
        <div className="glass-card rounded-2xl p-5 flex flex-col gap-4 group hover:border-primary/40 transition-all cursor-pointer">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-xl bg-gradient-to-br from-aurora-blue to-cyan-500 p-0.5">
                <div className="w-full h-full rounded-[10px] bg-background-dark flex items-center justify-center">
                  <Zap className="text-aurora-blue" size={20} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-slate-100 group-hover:text-aurora-blue transition-colors">Data Extractor</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="size-1.5 rounded-full bg-slate-500"></span>
                  <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Idle</span>
                </div>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
            Extracts structured JSON data from unstructured text documents and PDFs using OCR and LLM parsing.
          </p>
          <div className="flex gap-2 pt-2 border-t border-white/5">
            <button className="flex-1 py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-1">
              <Play size={14} /> Run Now
            </button>
            <Link to="/skills/2" className="px-4 py-2 bg-white/5 text-slate-300 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors flex items-center justify-center">
              <Settings size={14} />
            </Link>
          </div>
        </div>

        {/* Skill 3 */}
        <div className="glass-card rounded-2xl p-5 flex flex-col gap-4 group hover:border-primary/40 transition-all cursor-pointer opacity-70">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-xl bg-slate-800 flex items-center justify-center">
                <Shield className="text-slate-400" size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-300 group-hover:text-slate-100 transition-colors">Security Scanner</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="size-1.5 rounded-full bg-red-500"></span>
                  <span className="text-[10px] font-medium text-red-400 uppercase tracking-wider">Error</span>
                </div>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
            Continuous monitoring of dependencies and code patterns for known vulnerabilities.
          </p>
          <div className="flex gap-2 pt-2 border-t border-white/5">
            <button className="flex-1 py-2 bg-white/5 text-slate-300 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-1">
              View Logs
            </button>
            <button className="px-4 py-2 bg-white/5 text-slate-300 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors flex items-center justify-center">
              <Settings size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
