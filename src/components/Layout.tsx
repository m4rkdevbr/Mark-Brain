import { Outlet, NavLink } from 'react-router-dom';
import { Home, Brain, LineChart, User, Settings, Database, History, Terminal } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex h-screen overflow-hidden bg-background-dark text-slate-100 font-display">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-white/10 bg-background-dark/50 backdrop-blur-xl flex flex-col hidden md:flex">
        <div className="p-6 flex flex-col items-center gap-4 border-b border-white/10">
          <img src={user?.photoURL || "https://picsum.photos/seed/avatar/150/150"} alt="User Avatar" className="w-16 h-16 rounded-full border-2 border-primary/50" />
          <div className="text-center">
            <h2 className="font-bold text-lg">{user?.displayName || "User"}</h2>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <NavLink to="/" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
            <Home size={20} />
            <span className="font-medium">Chat</span>
          </NavLink>
          <NavLink to="/skills" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
            <Brain size={20} />
            <span className="font-medium">Mark Brain</span>
          </NavLink>
          <NavLink to="/history" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
            <History size={20} />
            <span className="font-medium">Histórico de Chat</span>
          </NavLink>
          <NavLink to="/memory" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
            <Database size={20} />
            <span className="font-medium">Memória e Conhecimento</span>
          </NavLink>
          <NavLink to="/data-ai" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
            <LineChart size={20} />
            <span className="font-medium">Insights e Analytics</span>
          </NavLink>
          <NavLink to="/mcp" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
            <Terminal size={20} />
            <span className="font-medium">Logs do Sistema</span>
          </NavLink>
          <div className="pt-4 mt-4 border-t border-white/10">
            <NavLink to="/settings" className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary/20 text-primary border-l-4 border-primary' : 'hover:bg-white/5 text-slate-400'}`}>
              <Settings size={20} />
              <span className="font-medium">Configurações Globais</span>
            </NavLink>
          </div>
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={logout} className="w-full py-2 bg-white/5 hover:bg-red-500/20 hover:text-red-500 rounded-xl transition-colors text-sm font-bold flex items-center justify-center gap-2">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto bg-background-dark aurora-gradient">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-glass-border px-4 pb-6 pt-3 flex justify-around bg-background-dark/90 backdrop-blur-xl">
        <NavLink to="/" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500'}`}>
          <Home size={24} />
          <p className="text-[10px] font-medium uppercase tracking-wider">Home</p>
        </NavLink>
        <NavLink to="/skills" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500'}`}>
          <Brain size={24} />
          <p className="text-[10px] font-medium uppercase tracking-wider">Brain</p>
        </NavLink>
        <NavLink to="/data-ai" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500'}`}>
          <LineChart size={24} />
          <p className="text-[10px] font-medium uppercase tracking-wider">Insights</p>
        </NavLink>
        <NavLink to="/profile" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500'}`}>
          <User size={24} />
          <p className="text-[10px] font-medium uppercase tracking-wider">Profile</p>
        </NavLink>
      </nav>
    </div>
  );
}
