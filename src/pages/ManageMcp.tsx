import { ArrowLeft, Plus, Database, Folder, MessageSquare, Terminal, Settings, ExternalLink, Lock, Brain, RefreshCw } from 'lucide-react';

export default function ManageMcp() {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-lg mx-auto overflow-x-hidden border-x border-white/5 shadow-2xl pb-24">
      {/* Header */}
      <header className="flex items-center p-6 justify-between">
        <button className="flex size-10 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
          <ArrowLeft className="text-slate-100" size={20} />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">Gerenciar MCP</h1>
        <div className="size-10"></div> {/* Spacer for symmetry */}
      </header>

      {/* Status Overview */}
      <div className="px-6 py-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-xl p-5 flex flex-col gap-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-sm">hub</span>
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Protocolos</p>
            </div>
            <p className="text-2xl font-bold">4 Ativos</p>
            <div className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-emerald-500"></span>
              <p className="text-emerald-500 text-xs font-medium">Sincronizado</p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-5 flex flex-col gap-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-sm">memory</span>
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Memória</p>
            </div>
            <p className="text-2xl font-bold">128 MB</p>
            <p className="text-slate-400 text-xs font-medium">8% de 1.5GB</p>
          </div>
        </div>
      </div>

      {/* Section Title & Add Button */}
      <div className="flex items-center justify-between px-6 pt-8 pb-4">
        <h2 className="text-lg font-semibold">Servidores MCP</h2>
        <button className="flex items-center gap-1 text-primary font-semibold text-sm hover:underline">
          <Plus size={16} />
          Novo Servidor
        </button>
      </div>

      {/* MCP Server List */}
      <div className="flex flex-col gap-3 px-6 pb-6">
        {/* SQLite Local */}
        <div className="glass-card rounded-2xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Database className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-semibold">SQLite Local</p>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500"></span>
                  <p className="text-xs text-slate-400">Conectado</p>
                </div>
              </div>
            </div>
            <label className="relative flex h-7 w-12 cursor-pointer items-center rounded-full bg-primary p-0.5 justify-end">
              <div className="h-6 w-6 rounded-full bg-white shadow-sm"></div>
              <input type="checkbox" className="hidden" defaultChecked />
            </label>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 py-2 px-4 rounded-lg bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors">Configurar</button>
            <button className="py-2 px-4 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors">
              <ExternalLink size={16} />
            </button>
          </div>
        </div>

        {/* FileSystem Access */}
        <div className="glass-card rounded-2xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Folder className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-semibold">FileSystem Access</p>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500"></span>
                  <p className="text-xs text-slate-400">Escrita/Leitura</p>
                </div>
              </div>
            </div>
            <label className="relative flex h-7 w-12 cursor-pointer items-center rounded-full bg-primary p-0.5 justify-end">
              <div className="h-6 w-6 rounded-full bg-white shadow-sm"></div>
              <input type="checkbox" className="hidden" defaultChecked />
            </label>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 py-2 px-4 rounded-lg bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors">Configurar</button>
            <button className="py-2 px-4 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors">
              <Settings size={16} />
            </button>
          </div>
        </div>

        {/* Slack Connector */}
        <div className="glass-card rounded-2xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 opacity-60">
              <div className="size-12 rounded-xl bg-slate-500/20 flex items-center justify-center">
                <MessageSquare className="text-slate-400" size={24} />
              </div>
              <div>
                <p className="font-semibold">Slack Connector</p>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-slate-500"></span>
                  <p className="text-xs text-slate-400">Desconectado</p>
                </div>
              </div>
            </div>
            <label className="relative flex h-7 w-12 cursor-pointer items-center rounded-full bg-slate-700 p-0.5 justify-start">
              <div className="h-6 w-6 rounded-full bg-slate-400 shadow-sm"></div>
              <input type="checkbox" className="hidden" />
            </label>
          </div>
          <button className="w-full py-2 px-4 rounded-lg bg-primary text-sm font-semibold hover:bg-primary/80 transition-all shadow-lg shadow-primary/20">Reconectar</button>
        </div>

        {/* GitHub Toolset */}
        <div className="glass-card rounded-2xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Terminal className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-semibold">GitHub Toolset</p>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500"></span>
                  <p className="text-xs text-slate-400">Repo: aurora-core</p>
                </div>
              </div>
            </div>
            <label className="relative flex h-7 w-12 cursor-pointer items-center rounded-full bg-primary p-0.5 justify-end">
              <div className="h-6 w-6 rounded-full bg-white shadow-sm"></div>
              <input type="checkbox" className="hidden" defaultChecked />
            </label>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 py-2 px-4 rounded-lg bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors">Configurar</button>
            <button className="py-2 px-4 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors">
              <Lock size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="px-6 py-4">
        <h2 className="text-lg font-semibold mb-4">Políticas de Acesso</h2>
        <div className="glass-card rounded-2xl overflow-hidden divide-y divide-white/5">
          <div className="p-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-medium">Modo Somente Leitura</span>
              <span className="text-xs text-slate-400">O LLM não pode modificar arquivos</span>
            </div>
            <label className="relative flex h-6 w-10 cursor-pointer items-center rounded-full bg-slate-700 p-0.5">
              <div className="h-5 w-5 rounded-full bg-white shadow-sm"></div>
              <input type="checkbox" className="hidden" />
            </label>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-medium">Confirmação de Escrita</span>
              <span className="text-xs text-slate-400">Solicitar antes de cada alteração</span>
            </div>
            <label className="relative flex h-6 w-10 cursor-pointer items-center rounded-full bg-primary p-0.5 justify-end">
              <div className="h-5 w-5 rounded-full bg-white shadow-sm"></div>
              <input type="checkbox" className="hidden" defaultChecked />
            </label>
          </div>
        </div>
      </div>

      {/* System Status Footer Widget */}
      <div className="mt-auto px-6 py-4">
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Brain className="text-primary" size={24} />
              <span className="absolute -top-1 -right-1 size-2.5 bg-emerald-500 rounded-full border-2 border-background-dark"></span>
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Cérebro Criativo</p>
              <p className="text-[10px] text-primary uppercase font-bold tracking-widest">Conectado Online</p>
            </div>
          </div>
          <button className="text-primary">
            <RefreshCw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
