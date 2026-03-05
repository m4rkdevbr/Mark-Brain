import { ArrowLeft, MoreVertical, TrendingUp, MessageSquare, Eye, GraduationCap, Rocket, Settings, Brain } from 'lucide-react';

export default function DataAi() {
  return (
    <div className="flex-1 px-4 py-6 flex flex-col gap-6 relative z-10 pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card bg-slate-900/40 border-b border-white/5 -mx-4 px-4">
        <div className="flex items-center justify-between py-4">
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors text-white">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold tracking-tight text-white">Data & AI</h1>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors text-white">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      {/* Hero / Description */}
      <div className="glass-card rounded-2xl p-5 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-xl shadow-inner shrink-0">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Mark Brain Intelligence</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-light">Explore advanced AI capabilities designed to enhance data processing and insights directly on your device.</p>
          </div>
        </div>
      </div>

      {/* Skills List */}
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 pl-1">Habilidades Disponíveis</h3>
        
        {/* Card 1: Análise Preditiva */}
        <div className="glass-card rounded-2xl overflow-hidden hover:bg-white/5 transition-colors group">
          <div className="h-32 w-full bg-cover bg-center relative" style={{backgroundImage: "url('https://picsum.photos/seed/data/800/400')"}}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
            <div className="absolute bottom-3 left-4">
              <span className="px-2 py-1 bg-purple-500/30 border border-purple-400/30 rounded text-xs font-medium text-purple-200 backdrop-blur-sm">Trend Analysis</span>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-white">Análise Preditiva</h4>
              <TrendingUp className="text-purple-400" size={20} />
            </div>
            <p className="text-slate-300 text-sm mb-4 font-light leading-relaxed">Utilize dados históricos para prever tendências futuras com alta precisão.</p>
            <div className="flex gap-2 mt-auto">
              <button className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-medium py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition-all border border-white/5">
                <GraduationCap size={16} />
                Conhecimento
              </button>
              <button className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 transition-all">
                <Rocket size={16} />
                Executar
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: NLP */}
        <div className="glass-card rounded-2xl overflow-hidden hover:bg-white/5 transition-colors group">
          <div className="h-32 w-full bg-cover bg-center relative" style={{backgroundImage: "url('https://picsum.photos/seed/network/800/400')"}}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
            <div className="absolute bottom-3 left-4">
              <span className="px-2 py-1 bg-teal-500/30 border border-teal-400/30 rounded text-xs font-medium text-teal-200 backdrop-blur-sm">Language Model</span>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-white">Processamento de Linguagem</h4>
              <MessageSquare className="text-teal-400" size={20} />
            </div>
            <p className="text-slate-300 text-sm mb-4 font-light leading-relaxed">Interprete e gere linguagem humana para análise de sentimentos e chat.</p>
            <div className="flex gap-2 mt-auto">
              <button className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-medium py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition-all border border-white/5">
                <GraduationCap size={16} />
                Conhecimento
              </button>
              <button className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-teal-900/20 transition-all">
                <Rocket size={16} />
                Executar
              </button>
            </div>
          </div>
        </div>

        {/* Card 3: Computer Vision */}
        <div className="glass-card rounded-2xl overflow-hidden hover:bg-white/5 transition-colors group">
          <div className="h-32 w-full bg-cover bg-center relative" style={{backgroundImage: "url('https://picsum.photos/seed/eye/800/400')"}}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
            <div className="absolute bottom-3 left-4">
              <span className="px-2 py-1 bg-blue-500/30 border border-blue-400/30 rounded text-xs font-medium text-blue-200 backdrop-blur-sm">Image Recog</span>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-white">Visão Computacional</h4>
              <Eye className="text-blue-400" size={20} />
            </div>
            <p className="text-slate-300 text-sm mb-4 font-light leading-relaxed">Analise imagens e vídeos para extrair informações visuais complexas.</p>
            <div className="flex gap-2 mt-auto">
              <button className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-medium py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition-all border border-white/5">
                <GraduationCap size={16} />
                Conhecimento
              </button>
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 transition-all">
                <Rocket size={16} />
                Executar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Widget */}
      <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-8 md:w-80 z-50">
        <div className="glass-card bg-slate-900/60 backdrop-blur-xl rounded-full px-4 py-3 flex items-center justify-between shadow-2xl border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Brain className="text-teal-400 animate-pulse" size={24} />
              <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-slate-900"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white tracking-wide">Cérebro Criativo</span>
              <span className="text-[10px] text-green-400 font-medium">Conectado Online</span>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <Settings size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
