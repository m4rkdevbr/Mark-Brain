import { ArrowLeft, RefreshCw, Settings, Cpu, Image as ImageIcon, Video, Mic, Search, Shield, CloudRain, FileText, Fingerprint } from 'lucide-react';

export default function ApiIntegrations() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 pb-24">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 glass-card px-6 py-4 flex items-center justify-between border-b border-primary/10 rounded-xl mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
            <ArrowLeft size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">API Integrations</h1>
            <p className="text-xs text-slate-400">Aurora - Mark Brain Ecosystem</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 hover:bg-primary/20 transition-colors">
            <RefreshCw size={18} className="text-primary" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20">
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Global Status / Billing Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-6 rounded-xl aurora-gradient flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary/80">Monthly Credits</span>
            <h3 className="text-3xl font-bold mt-1">84.2% <span className="text-sm font-normal text-emerald-400 ml-2">↑ 12%</span></h3>
          </div>
          <div className="mt-4 w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[84%]"></div>
          </div>
        </div>
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between border-primary/20">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Estimated Cost</span>
            <h3 className="text-3xl font-bold mt-1">$142.50</h3>
          </div>
          <p className="text-xs text-slate-400 mt-4">Next billing cycle: Oct 28, 2023</p>
        </div>
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between border-primary/20">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Requests</span>
            <h3 className="text-3xl font-bold mt-1">1.2k <span className="text-sm font-normal text-slate-500 ml-2">per/hr</span></h3>
          </div>
          <div className="flex gap-1 mt-4 items-end h-8">
            <div className="w-full bg-primary/40 h-[40%] rounded-sm"></div>
            <div className="w-full bg-primary/40 h-[60%] rounded-sm"></div>
            <div className="w-full bg-primary/40 h-[30%] rounded-sm"></div>
            <div className="w-full bg-primary/60 h-[80%] rounded-sm"></div>
            <div className="w-full bg-primary h-[100%] rounded-sm"></div>
          </div>
        </div>
      </section>

      {/* LLM Engines */}
      <section>
        <div className="flex items-center justify-between mb-4 px-2">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Cpu className="text-primary" />
            LLM Engines
          </h2>
          <span className="text-sm text-primary font-medium cursor-pointer hover:underline">View All</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* OpenAI Card */}
          <div className="glass-card rounded-xl p-4 flex flex-col items-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all">
            <div className="w-16 h-16 rounded-xl bg-white/5 p-3 mb-4 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">smart_toy</span>
            </div>
            <h4 className="font-bold">OpenAI</h4>
            <div className="flex items-center gap-1.5 mt-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
              <span className="text-xs text-slate-400">Connected</span>
            </div>
            <button className="w-full py-2 bg-primary/20 text-primary text-sm font-semibold rounded hover:bg-primary hover:text-white transition-all">Configure</button>
          </div>
          {/* Anthropic Card */}
          <div className="glass-card rounded-xl p-4 flex flex-col items-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all">
            <div className="w-16 h-16 rounded-xl bg-white/5 p-3 mb-4 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">psychology</span>
            </div>
            <h4 className="font-bold">Anthropic</h4>
            <div className="flex items-center gap-1.5 mt-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
              <span className="text-xs text-slate-400">Connected</span>
            </div>
            <button className="w-full py-2 bg-primary/20 text-primary text-sm font-semibold rounded hover:bg-primary hover:text-white transition-all">Configure</button>
          </div>
          {/* Gemini Card */}
          <div className="glass-card rounded-xl p-4 flex flex-col items-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all">
            <div className="w-16 h-16 rounded-xl bg-white/5 p-3 mb-4 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">auto_awesome</span>
            </div>
            <h4 className="font-bold">Google Gemini</h4>
            <div className="flex items-center gap-1.5 mt-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
              <span className="text-xs text-slate-400">Connected</span>
            </div>
            <button className="w-full py-2 bg-primary/20 text-primary text-sm font-semibold rounded hover:bg-primary hover:text-white transition-all">Configure</button>
          </div>
          {/* Meta Card */}
          <div className="glass-card rounded-xl p-4 flex flex-col items-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all">
            <div className="w-16 h-16 rounded-xl bg-white/5 p-3 mb-4 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">all_inclusive</span>
            </div>
            <h4 className="font-bold">Meta Llama</h4>
            <div className="flex items-center gap-1.5 mt-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-slate-600"></span>
              <span className="text-xs text-slate-400">Disconnected</span>
            </div>
            <button className="w-full py-2 border border-primary/30 text-slate-300 text-sm font-semibold rounded hover:bg-primary hover:text-white transition-all">Connect</button>
          </div>
        </div>
      </section>

      {/* Vision, Media & Specialized */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ImageIcon className="text-primary" />
              Vision & Media
            </h2>
          </div>
          <div className="space-y-3">
            <div className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <ImageIcon size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Midjourney (API)</h4>
                  <p className="text-xs text-slate-400">Generative Image Engine</p>
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-400 px-3 py-1 bg-emerald-400/10 rounded-full">Connected</span>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <Video size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Pika / Sora</h4>
                  <p className="text-xs text-slate-400">AI Video Generation</p>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-400 px-3 py-1 bg-white/5 rounded-full">Setup Required</span>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400">
                  <Mic size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">ElevenLabs</h4>
                  <p className="text-xs text-slate-400">Advanced Neural Voice</p>
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-400 px-3 py-1 bg-emerald-400/10 rounded-full">Connected</span>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Search className="text-primary" />
              Search & Tools
            </h2>
          </div>
          <div className="space-y-3">
            <div className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Search size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Google Search API</h4>
                  <p className="text-xs text-slate-400">Real-time Web Browsing</p>
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-400 px-3 py-1 bg-emerald-400/10 rounded-full">Connected</span>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Brave Search</h4>
                  <p className="text-xs text-slate-400">Privacy-First Results</p>
                </div>
              </div>
              <button className="text-xs font-medium text-primary hover:underline">Connect API</button>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center justify-between hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400">
                  <CloudRain size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Weather API</h4>
                  <p className="text-xs text-slate-400">Global Forecast Data</p>
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-400 px-3 py-1 bg-emerald-400/10 rounded-full">Connected</span>
            </div>
          </div>
        </section>
      </div>

      {/* Processing & Analysis */}
      <section>
        <div className="flex items-center justify-between mb-4 px-2">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FileText className="text-primary" />
            Processing & Analysis
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card rounded-xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-all flex items-start gap-5">
            <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
              <FileText size={28} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold">Unstructured.io</h4>
                <span className="text-[10px] font-bold uppercase text-primary border border-primary/40 px-2 py-0.5 rounded">PDF Parser</span>
              </div>
              <p className="text-sm text-slate-400 mt-1 leading-relaxed">Advanced document parsing for complex PDFs and images into structured LLM-ready data.</p>
              <div className="mt-4 flex gap-4 items-center">
                <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[65%]"></div>
                </div>
                <span className="text-xs font-medium">65% Load</span>
              </div>
            </div>
          </div>
          <div className="glass-card rounded-xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-all flex items-start gap-5">
            <div className="size-14 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0 border border-cyan-500/20">
              <Fingerprint size={28} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold">Vision Analyzer</h4>
                <span className="text-[10px] font-bold uppercase text-cyan-400 border border-cyan-400/40 px-2 py-0.5 rounded">Deep Analysis</span>
              </div>
              <p className="text-sm text-slate-400 mt-1 leading-relaxed">Native frame-by-frame video analysis and high-fidelity image object detection.</p>
              <div className="mt-4 flex gap-3">
                <button className="text-xs font-semibold px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-md">Analyze Log</button>
                <button className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-md">Settings</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
