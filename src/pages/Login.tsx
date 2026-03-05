import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

export default function Login() {
  const { user, signInWithGoogle } = useAuth();

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="bg-background-dark font-display text-slate-100 min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Aurora Background Accent */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full"></div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Logo/Avatar Section */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-32 h-32 rounded-xl aurora-gradient p-1 shadow-2xl shadow-primary/20">
            <div className="w-full h-full bg-background-dark rounded-[22px] flex items-center justify-center overflow-hidden">
              <span className="material-symbols-outlined text-6xl text-primary">psychology</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Aurora</h1>
          <p className="text-slate-400 font-medium">Mark Brain Assistant</p>
        </div>

        {/* Login Form Container */}
        <div className="glass-card rounded-xl p-8 space-y-6 shadow-2xl">
          <h2 className="text-2xl font-semibold text-center pb-2">Entrar no Aurora</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 px-1">E-mail</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-slate-500">mail</span>
                <input type="email" placeholder="seu@email.com" className="w-full bg-white/5 border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-slate-100 placeholder:text-slate-600" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-medium text-slate-400">Senha</label>
                <a href="#" className="text-xs text-primary hover:underline">Esqueceu a senha?</a>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-slate-500">lock</span>
                <input type="password" placeholder="••••••••" className="w-full bg-white/5 border-white/10 rounded-xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-slate-100 placeholder:text-slate-600" />
                <button className="absolute right-4 text-slate-500 hover:text-slate-300">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>
          </div>

          <button onClick={signInWithGoogle} className="w-full aurora-gradient hover:opacity-90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 group">
            Acessar Cérebro
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">bolt</span>
          </button>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/5"></div>
            <span className="flex-shrink mx-4 text-slate-500 text-xs font-medium uppercase tracking-widest">Ou continue com</span>
            <div className="flex-grow border-t border-white/5"></div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button onClick={signInWithGoogle} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
              <span className="text-sm font-medium">Google</span>
            </button>
          </div>
        </div>

        <div className="text-center space-y-6">
          <p className="text-slate-400">
            Não tem uma conta? <a href="#" className="text-primary font-semibold hover:underline">Criar agora</a>
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-medium text-emerald-500 uppercase tracking-tighter">Cérebro Criativo: Conectado ✅</span>
          </div>
        </div>
      </div>
    </div>
  );
}
