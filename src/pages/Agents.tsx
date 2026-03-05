import { ArrowLeft, Plus, Shield, Code, Search, Zap, Brain } from 'lucide-react';

export default function Agents() {
  return (
    <div className="max-w-md mx-auto px-4 py-6 pb-32 space-y-6">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card px-4 py-4 mb-6 rounded-xl flex items-center justify-between">
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold tracking-tight">Agentes & Protocolos</h1>
        <button className="p-2 rounded-full bg-primary text-white hover:opacity-90 transition-opacity">
          <Plus size={20} />
        </button>
      </header>

      {/* Summary Section */}
      <section className="grid grid-cols-2 gap-4">
        <div className="glass-card p-5 rounded-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/20 blur-2xl rounded-full"></div>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Agentes Ativos</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">12</span>
            <span className="text-emerald-400 text-xs font-semibold">+2%</span>
          </div>
        </div>
        <div className="glass-card p-5 rounded-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-aurora-purple/20 blur-2xl rounded-full"></div>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Autonomia</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">85%</span>
            <span className="text-emerald-400 text-xs font-semibold">+5%</span>
          </div>
        </div>
      </section>

      {/* MCP Configuration */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest px-1">Configuração MCP</h2>
        <div className="glass-card p-1 rounded-2xl">
          <div className="flex items-center gap-4 p-4">
            <div className="size-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <Shield size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-base">Model Context Protocol</h3>
              <p className="text-slate-400 text-xs">Acesso seguro a bases locais e ferramentas</p>
            </div>
            <label className="relative flex h-7 w-12 cursor-pointer items-center rounded-full bg-slate-800 p-1 transition-colors has-[:checked]:bg-primary">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5"></div>
            </label>
          </div>
          <div className="border-t border-white/5 p-4 flex justify-between items-center">
            <span className="text-xs text-slate-300">Protocolos Ativos: 4</span>
            <button className="text-xs text-primary font-bold">GERENCIAR</button>
          </div>
        </div>
      </section>

      {/* Agent Fleet */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest px-1">Frota de Agentes</h2>
        
        {/* Agent Card 1 */}
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
          <div className="size-14 rounded-full bg-gradient-to-br from-aurora-purple to-primary p-0.5">
            <div className="w-full h-full rounded-full bg-background-dark flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                <Code className="text-aurora-purple" size={24} />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold">Coding Agent</h3>
              <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
            </div>
            <p className="text-xs text-slate-400">Refatoração & Debugging</p>
          </div>
          <button className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full text-xs font-bold transition-all border border-white/10">
            GERIR
          </button>
        </div>

        {/* Agent Card 2 */}
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
          <div className="size-14 rounded-full bg-gradient-to-br from-aurora-blue to-primary p-0.5">
            <div className="w-full h-full rounded-full bg-background-dark flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                <Search className="text-aurora-blue" size={24} />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold">Research Assistant</h3>
              <span className="size-2 rounded-full bg-slate-500"></span>
            </div>
            <p className="text-xs text-slate-400">Idle - Aguardando prompt</p>
          </div>
          <button className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full text-xs font-bold transition-all border border-white/10">
            GERIR
          </button>
        </div>

        {/* Agent Card 3 */}
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
          <div className="size-14 rounded-full bg-gradient-to-br from-pink-500 to-aurora-purple p-0.5">
            <div className="w-full h-full rounded-full bg-background-dark flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                <Zap className="text-pink-400" size={24} />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold">Executive Automator</h3>
              <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
            </div>
            <p className="text-xs text-slate-400">Processando Agenda</p>
          </div>
          <button className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full text-xs font-bold transition-all border border-white/10">
            GERIR
          </button>
        </div>
      </section>

      {/* Orchestration Settings */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest px-1">Orquestração</h2>
        <div className="glass-card p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-sm">Colaboração Multi-Agente</p>
              <p className="text-xs text-slate-500">Hand-off automático entre especialistas</p>
            </div>
            <label className="relative flex h-6 w-10 cursor-pointer items-center rounded-full bg-primary p-1">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="h-4 w-4 translate-x-4 rounded-full bg-white transition-transform peer-checked:translate-x-4"></div>
            </label>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Prioridade de Lógica</p>
            <div className="flex gap-2">
              <span className="bg-primary/30 text-primary text-[10px] font-bold px-3 py-1 rounded-full border border-primary/20">EFICIÊNCIA</span>
              <span className="bg-white/5 text-slate-400 text-[10px] font-bold px-3 py-1 rounded-full border border-white/10">CUSTO</span>
              <span className="bg-white/5 text-slate-400 text-[10px] font-bold px-3 py-1 rounded-full border border-white/10">PRECISÃO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Brain Status Widget */}
      <div className="bg-primary/90 backdrop-blur-xl p-3 rounded-2xl flex items-center justify-between shadow-2xl shadow-primary/20 mt-8">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-white/20 flex items-center justify-center">
            <Brain className="text-white" size={16} />
          </div>
          <p className="text-white text-sm font-semibold">Cérebro Criativo: <span className="text-emerald-300">Conectado ✅</span></p>
        </div>
        <div className="flex -space-x-2">
          <div className="size-6 rounded-full border-2 border-primary bg-slate-800 flex items-center justify-center">
            <span className="text-[8px] font-bold">AI</span>
          </div>
          <div className="size-6 rounded-full border-2 border-primary bg-slate-700 flex items-center justify-center">
            <span className="text-[8px] font-bold">MCP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
