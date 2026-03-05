import { ArrowLeft, HelpCircle, Brain, Palette, Shield, Code, Cloud, Key, Trash2 } from 'lucide-react';

export default function GlobalSettings() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24">
      <header className="sticky top-0 z-50 glass-card px-6 py-4 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center size-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Global Settings</h1>
            <p className="text-xs text-slate-400">Aurora - Mark Brain v2.4.0</p>
          </div>
        </div>
        <button className="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary">
          <HelpCircle size={20} />
        </button>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 pt-6 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Brain className="text-primary" size={20} />
            <h2 className="text-lg font-semibold">AI Engine Settings</h2>
          </div>
          <div className="glass-card p-6 rounded-xl space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Temperature Control</label>
                <span className="text-xs font-mono bg-primary/20 px-2 py-1 rounded-full text-primary">0.7</span>
              </div>
              <div className="relative h-2 w-full bg-slate-800 rounded-full">
                <div className="absolute left-0 top-0 h-full w-[70%] bg-primary rounded-full"></div>
                <div className="absolute left-[70%] -top-1.5 size-5 bg-slate-100 rounded-full border-2 border-primary shadow-lg shadow-primary/20"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Model Selection</label>
                <select className="bg-slate-900/50 border border-primary/20 rounded-full text-sm focus:ring-primary focus:border-primary p-2 outline-none">
                  <option>Gemini 3.1 Pro</option>
                  <option>Gemini 3 Flash</option>
                  <option>Gemini Flash Lite</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Response Length</label>
                <select className="bg-slate-900/50 border border-primary/20 rounded-full text-sm focus:ring-primary focus:border-primary p-2 outline-none">
                  <option>Concise (Short)</option>
                  <option selected>Balanced</option>
                  <option>Detailed (Long)</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Palette className="text-primary" size={20} />
            <h2 className="text-lg font-semibold">Interface & Theme</h2>
          </div>
          <div className="glass-card p-6 rounded-xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-medium">Aurora Effect Intensity</span>
                <span className="text-xs text-slate-400">Adjust the frosted glass blur level</span>
              </div>
              <div className="flex gap-1">
                <div className="size-6 rounded-full border border-primary/30"></div>
                <div className="size-6 rounded-full bg-primary/40"></div>
                <div className="size-6 rounded-full bg-primary border-2 border-white shadow-lg"></div>
              </div>
            </div>
            <div className="h-px bg-primary/10 w-full"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Font Size</label>
                <div className="flex bg-slate-900/50 rounded-full p-1 border border-primary/10">
                  <button className="flex-1 py-1 text-xs rounded-full">S</button>
                  <button className="flex-1 py-1 text-xs rounded-full bg-primary text-white">M</button>
                  <button className="flex-1 py-1 text-xs rounded-full">L</button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Language</label>
                <select className="w-full bg-slate-900/50 border border-primary/20 rounded-full text-sm p-2 outline-none">
                  <option>English (US)</option>
                  <option selected>Português (BR)</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Shield className="text-primary" size={20} />
            <h2 className="text-lg font-semibold">Security & Privacy</h2>
          </div>
          <div className="glass-card p-4 rounded-xl space-y-4">
            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">fingerprint</span>
                <span className="text-sm font-medium">Biometric Lock</span>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 size-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-2 bg-primary/5 rounded-full px-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-green-400 text-sm">enhanced_encryption</span>
                <span className="text-xs font-medium text-slate-300">Data Encryption: Active (AES-256)</span>
              </div>
              <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
            </div>
            <button className="w-full py-3 rounded-full border border-red-500/30 text-red-500 text-sm font-semibold hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2">
              <Trash2 size={16} />
              Clear All Memories
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Code className="text-primary" size={20} />
            <h2 className="text-lg font-semibold">Integrations</h2>
          </div>
          <div className="space-y-2">
            <div className="glass-card p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center">
                  <Code size={16} />
                </div>
                <span className="text-sm font-medium">GitHub API</span>
              </div>
              <span className="text-xs text-primary font-medium cursor-pointer">Configure</span>
            </div>
            <div className="glass-card p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center">
                  <Cloud size={16} />
                </div>
                <span className="text-sm font-medium">AWS S3 Storage</span>
              </div>
              <span className="text-xs text-slate-400 font-medium cursor-pointer">Connected</span>
            </div>
            <div className="glass-card p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center">
                  <Key size={16} />
                </div>
                <span className="text-sm font-medium">OpenAI Keys</span>
              </div>
              <span className="text-xs text-primary font-medium cursor-pointer">Manage</span>
            </div>
          </div>
        </section>

        <section className="pt-4 pb-12 text-center space-y-3">
          <p className="text-xs text-slate-500">System Version: Aurora Beta 2.4.0-rev12</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-xs text-primary hover:underline underline-offset-4">Terms of Service</a>
            <a href="#" className="text-xs text-primary hover:underline underline-offset-4">Privacy Policy</a>
          </div>
          <button className="px-6 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-all">
            Check for Updates
          </button>
        </section>
      </main>

      <div className="fixed top-0 right-0 -z-10 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-80 h-80 bg-purple-600/10 blur-[100px] rounded-full"></div>
    </div>
  );
}
