import { useAuth } from '../contexts/AuthContext';
import Avatar from '../components/Avatar';
import { ArrowLeft, Edit2, User, Shield, EyeOff, Moon, Bell, Globe, Info, Terminal, LogOut, CheckCircle2 } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-md mx-auto p-4 space-y-6 pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 glass-card border-b border-glass-border px-4 py-4 flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <ArrowLeft className="text-slate-100" />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">Profile</h1>
        <div className="ml-auto">
          <span className="material-symbols-outlined text-primary">auto_awesome</span>
        </div>
      </header>

      {/* User Header */}
      <section className="flex flex-col items-center py-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-aurora-blue to-aurora-purple rounded-full blur opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-28 h-28 rounded-full border-4 border-background-dark overflow-hidden bg-background-dark">
            <Avatar name={user?.displayName} src={user?.photoURL} className="w-full h-full text-3xl" />
          </div>
          <button className="absolute bottom-1 right-1 bg-primary p-2 rounded-full shadow-lg border-2 border-background-dark">
            <Edit2 size={14} className="text-white" />
          </button>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-100">{user?.displayName || "User"}</h2>
        <p className="text-slate-400 font-medium">{user?.email}</p>
      </section>

      {/* Account Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Account</h3>
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-glass-border">
            <User className="text-aurora-blue" />
            <div className="flex-1">
              <p className="font-medium">Personal Info</p>
              <p className="text-xs text-slate-400">Manage your identity and details</p>
            </div>
            <span className="material-symbols-outlined text-slate-600">chevron_right</span>
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-glass-border">
            <Shield className="text-aurora-blue" />
            <div className="flex-1">
              <p className="font-medium">Security</p>
              <p className="text-xs text-slate-400">Password and 2FA settings</p>
            </div>
            <span className="material-symbols-outlined text-slate-600">chevron_right</span>
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors">
            <EyeOff className="text-aurora-blue" />
            <div className="flex-1">
              <p className="font-medium">Privacy</p>
              <p className="text-xs text-slate-400">Control your visibility</p>
            </div>
            <span className="material-symbols-outlined text-slate-600">chevron_right</span>
          </div>
        </div>
      </section>

      {/* Preferences Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Preferences</h3>
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-glass-border">
            <Moon className="text-aurora-purple" />
            <div className="flex-1">
              <p className="font-medium">Theme</p>
              <p className="text-xs text-slate-400">Currently: Dark Mode</p>
            </div>
            <div className="flex bg-background-dark/50 rounded-lg p-1 border border-glass-border">
              <span className="material-symbols-outlined text-sm px-2 text-slate-500">light_mode</span>
              <span className="material-symbols-outlined text-sm px-2 bg-primary text-white rounded">dark_mode</span>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-glass-border">
            <Bell className="text-aurora-purple" />
            <div className="flex-1">
              <p className="font-medium">Notifications</p>
              <p className="text-xs text-slate-400">Push, email, and desktop alerts</p>
            </div>
            <span className="material-symbols-outlined text-slate-600">chevron_right</span>
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors">
            <Globe className="text-aurora-purple" />
            <div className="flex-1">
              <p className="font-medium">Language</p>
              <p className="text-xs text-slate-400">English (US)</p>
            </div>
            <span className="material-symbols-outlined text-slate-600">chevron_right</span>
          </div>
        </div>
      </section>

      {/* System Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">System</h3>
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-glass-border">
            <Info className="text-slate-400" />
            <div className="flex-1">
              <p className="font-medium">About Aurora</p>
            </div>
            <span className="material-symbols-outlined text-slate-600 text-sm">open_in_new</span>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-glass-border">
            <div className="flex items-center gap-4">
              <Terminal className="text-slate-400" />
              <p className="font-medium">Mark Brain Version</p>
            </div>
            <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-slate-400">v2.4.1-stable</span>
          </div>
          <div onClick={logout} className="flex items-center gap-4 p-4 hover:bg-red-500/10 cursor-pointer transition-colors">
            <LogOut className="text-red-500" />
            <p className="font-medium text-red-500">Logout</p>
          </div>
        </div>
      </section>

      {/* Status Widget */}
      <div className="relative group mt-8">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition"></div>
        <div className="relative glass-card rounded-xl p-4 flex items-center justify-between bg-emerald-500/5">
          <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <p className="font-bold text-sm tracking-tight text-emerald-400">Cérebro Criativo: Conectado</p>
          </div>
          <CheckCircle2 className="text-emerald-500" />
        </div>
      </div>
    </div>
  );
}
