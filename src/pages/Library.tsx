import { ArrowLeft, Search, Filter, BookOpen, FileText, Image as ImageIcon, Video, MoreVertical, Download, Trash2, FolderPlus } from 'lucide-react';

export default function Library() {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-4xl mx-auto overflow-x-hidden pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card px-6 py-4 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center size-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Biblioteca</h1>
            <p className="text-xs text-slate-400">Arquivos e Conhecimento</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-all">
            <Search size={20} />
          </button>
          <button className="flex items-center justify-center size-10 rounded-full bg-primary text-white shadow-lg shadow-primary/20">
            <FolderPlus size={20} />
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="px-6 py-4 flex gap-3 overflow-x-auto scrollbar-hide">
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-medium shrink-0">
          <BookOpen size={16} />
          Todos
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium shrink-0 transition-colors">
          <FileText size={16} />
          Documentos
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium shrink-0 transition-colors">
          <ImageIcon size={16} />
          Imagens
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium shrink-0 transition-colors">
          <Video size={16} />
          Vídeos
        </button>
        <button className="flex items-center justify-center size-9 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 shrink-0 transition-colors ml-auto">
          <Filter size={16} />
        </button>
      </div>

      {/* Content Grid */}
      <main className="flex-1 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Item 1: PDF */}
        <div className="glass-card rounded-xl p-4 flex flex-col gap-3 group hover:border-primary/30 transition-all cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="size-12 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
              <FileText size={24} />
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 line-clamp-1 group-hover:text-primary transition-colors">Relatório_Q3_2023.pdf</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-slate-400">2.4 MB</span>
              <span className="size-1 rounded-full bg-slate-600"></span>
              <span className="text-xs text-slate-400">Há 2 dias</span>
            </div>
          </div>
          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="flex-1 py-1.5 bg-primary/10 text-primary rounded text-xs font-semibold hover:bg-primary hover:text-white transition-colors">Abrir</button>
            <button className="px-3 py-1.5 bg-white/5 text-slate-300 rounded hover:bg-white/10 transition-colors"><Download size={14} /></button>
          </div>
        </div>

        {/* Item 2: Image */}
        <div className="glass-card rounded-xl p-4 flex flex-col gap-3 group hover:border-primary/30 transition-all cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="size-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 overflow-hidden relative">
              <img src="https://picsum.photos/seed/design/100/100" alt="Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
              <ImageIcon size={24} className="relative z-10 drop-shadow-md" />
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 line-clamp-1 group-hover:text-primary transition-colors">Design_System_v2.png</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-slate-400">4.1 MB</span>
              <span className="size-1 rounded-full bg-slate-600"></span>
              <span className="text-xs text-slate-400">Semana passada</span>
            </div>
          </div>
          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="flex-1 py-1.5 bg-primary/10 text-primary rounded text-xs font-semibold hover:bg-primary hover:text-white transition-colors">Visualizar</button>
            <button className="px-3 py-1.5 bg-white/5 text-slate-300 rounded hover:bg-white/10 transition-colors"><Download size={14} /></button>
          </div>
        </div>

        {/* Item 3: Markdown */}
        <div className="glass-card rounded-xl p-4 flex flex-col gap-3 group hover:border-primary/30 transition-all cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="size-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <BookOpen size={24} />
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 line-clamp-1 group-hover:text-primary transition-colors">Anotações_Reunião.md</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-slate-400">12 KB</span>
              <span className="size-1 rounded-full bg-slate-600"></span>
              <span className="text-xs text-slate-400">Hoje, 10:30</span>
            </div>
          </div>
          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="flex-1 py-1.5 bg-primary/10 text-primary rounded text-xs font-semibold hover:bg-primary hover:text-white transition-colors">Editar</button>
            <button className="px-3 py-1.5 bg-white/5 text-slate-300 rounded hover:bg-white/10 transition-colors"><Trash2 size={14} className="text-red-400" /></button>
          </div>
        </div>
      </main>

      {/* Storage Status */}
      <div className="px-6 py-8 mt-auto">
        <div className="glass-card rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-sm font-semibold">Armazenamento</p>
              <p className="text-xs text-slate-400">45GB usados de 100GB</p>
            </div>
            <span className="text-lg font-bold text-primary">45%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-aurora-purple w-[45%] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
