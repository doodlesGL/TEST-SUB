
import React, { useState, useEffect } from 'react';
import { Power, Shield, Activity, Lock, RefreshCcw, UserPlus } from 'lucide-react';
import { soundService } from '../services/soundService';
import { UserProfile } from '../types';
import RankBadge from './RankBadge';

interface StartupMenuProps {
  onStart: (username: string, isResume?: boolean) => void;
  existingProfile?: UserProfile;
}

const StartupMenu: React.FC<StartupMenuProps> = ({ onStart, existingProfile }) => {
  const [username, setUsername] = useState(existingProfile?.username || "");
  const [isBooting, setIsBooting] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState<'selection' | 'new'>(existingProfile ? 'selection' : 'new');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBooting(false);
      setTimeout(() => setShowForm(true), 500);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    if (!username.trim()) return;
    soundService.play('start');
    onStart(username, mode === 'selection');
  };

  const selectNewCharacter = () => {
    soundService.play('click');
    setUsername("");
    setMode('new');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Scan Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]" />
        <div className="absolute top-0 left-0 w-full h-full animate-[scan_8s_linear_infinite] bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent" />
      </div>

      <div className="relative z-20 w-full max-w-sm px-8 text-center">
        {isBooting ? (
          <div className="space-y-4 animate-pulse">
            <Activity className="mx-auto text-cyan-400" size={48} />
            <div className="font-gaming text-xs text-cyan-500 tracking-[0.3em] uppercase">
              Initializing Bio-Metrics...
            </div>
          </div>
        ) : (
          <div className={`transition-all duration-1000 ${showForm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="mb-8">
              <h1 className="font-gaming text-3xl font-black text-white tracking-tighter mb-2 italic">
                RANK UP <span className="text-cyan-400">FITNESS</span>
              </h1>
              <div className="flex items-center justify-center gap-2 text-[10px] font-gaming text-zinc-500 uppercase tracking-widest">
                <Shield size={12} /> System Status: Operational
              </div>
            </div>

            {mode === 'selection' && existingProfile ? (
              <div className="space-y-4">
                <div 
                  onClick={handleStart}
                  className="glass-panel p-6 rounded-3xl border-cyan-500/40 relative group cursor-pointer hover:border-cyan-400 hover:scale-[1.02] transition-all bg-gradient-to-b from-cyan-900/10 to-transparent"
                >
                  <div className="absolute -top-3 -left-3 p-1 bg-cyan-500 rounded-full text-black">
                    <Power size={14} />
                  </div>
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-16 h-16 rounded-xl border-2 border-cyan-400 overflow-hidden neon-glow-cyan bg-zinc-900">
                       <img src={existingProfile.avatar} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-gaming text-white uppercase tracking-wider">{existingProfile.username}</h3>
                      <p className="text-[10px] font-gaming text-zinc-400 uppercase tracking-widest mb-2">Level {existingProfile.level} Operative</p>
                      <RankBadge rank={existingProfile.rank} className="scale-75 -ml-2" />
                    </div>
                  </div>
                  <div className="mt-4 w-full py-3 bg-cyan-500 text-black font-gaming font-bold tracking-widest rounded-xl text-xs text-center uppercase">
                    Resume Mission
                  </div>
                </div>

                <button 
                  onClick={selectNewCharacter}
                  className="w-full py-4 border border-zinc-800 rounded-2xl font-gaming text-[10px] text-zinc-500 uppercase tracking-[0.2em] hover:bg-zinc-900 hover:text-zinc-300 transition-all flex items-center justify-center gap-2"
                >
                  <UserPlus size={14} /> Create New Character
                </button>
              </div>
            ) : (
              <div className="glass-panel p-8 rounded-3xl border-cyan-500/20 relative group">
                <div className="absolute -top-3 -left-3">
                  <Lock size={20} className="text-cyan-500/50" />
                </div>
                
                <div className="mb-6 text-left">
                  <label className="block font-gaming text-[9px] text-zinc-500 uppercase tracking-widest mb-2">
                    Enter Player Callsign
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="NEW_RECRUIT"
                    className="w-full bg-black/50 border-b-2 border-zinc-800 focus:border-cyan-500 outline-none px-0 py-2 font-gaming text-white uppercase tracking-wider transition-colors placeholder:text-zinc-700"
                  />
                </div>

                <button
                  onClick={handleStart}
                  disabled={!username.trim()}
                  className="w-full py-4 bg-cyan-500 text-black font-gaming font-bold tracking-[0.2em] rounded-xl neon-glow-cyan hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale disabled:hover:scale-100"
                >
                  <Power size={20} />
                  {existingProfile ? 'OVERWRITE & START' : 'INITIATE SESSION'}
                </button>
                
                {existingProfile && (
                   <button 
                    onClick={() => { soundService.play('click'); setMode('selection'); setUsername(existingProfile.username); }}
                    className="mt-4 w-full text-[10px] font-gaming text-zinc-600 hover:text-zinc-400 uppercase tracking-widest"
                   >
                     Cancel & Resume Save
                   </button>
                )}
              </div>
            )}

            <p className="mt-8 text-[8px] font-gaming text-zinc-600 uppercase tracking-[0.4em]">
              Sector 77 // Global Protocol v1.0.4
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
};

export default StartupMenu;
