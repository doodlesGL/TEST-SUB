
import React, { useState, useEffect, useRef } from 'react';
import { Dungeon, Gear } from '../types';
import { Sword, Shield, Heart, Zap, Crosshair, AlertCircle, Trophy, ChevronRight, Package, Plus, Minus, Sparkles } from 'lucide-react';
import { soundService } from '../services/soundService';

interface DungeonBattleProps {
  dungeon: Dungeon;
  playerMaxHp: number;
  equippedGear: Partial<Record<Gear['type'], Gear>>;
  onVictory: (xp: number, targetMuscles: string[], lootedGear?: Gear) => void;
  onFlee: () => void;
  onDefeat: () => void;
}

const DungeonBattle: React.FC<DungeonBattleProps> = ({ dungeon, playerMaxHp, equippedGear, onVictory, onFlee, onDefeat }) => {
  const [monsterHp, setMonsterHp] = useState(dungeon.monsterHp);
  const [playerHp, setPlayerHp] = useState(playerMaxHp);
  const [repCount, setRepCount] = useState<number>(0);
  const [battleState, setBattleState] = useState<'combat' | 'victory' | 'defeat'>('combat');
  const [isHitting, setIsHitting] = useState(false);
  const [isTakingDamage, setIsTakingDamage] = useState(false);
  const [monsterTimer, setMonsterTimer] = useState(12);
  const [battleLog, setBattleLog] = useState<string[]>(["BATTLE READY", `ENEMY: ${dungeon.monsterName}`]);
  const [showLootAnim, setShowLootAnim] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (battleState !== 'combat') return;

    timerRef.current = setInterval(() => {
      setMonsterTimer((prev) => {
        if (prev <= 1) {
          handleMonsterAttack();
          return 12;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [battleState]);

  const handleMonsterAttack = () => {
    setIsTakingDamage(true);
    soundService.play('click');
    
    const totalDefense = Object.values(equippedGear).reduce((acc, gear) => acc + (gear?.bonus || 0), 0);
    const reduction = 1 - (totalDefense / 100);
    const damage = Math.max(1, Math.floor(dungeon.monsterAttack * reduction));
    
    setPlayerHp(prev => Math.max(0, prev - damage));
    setBattleLog(prev => [`ENEMY STRIKE! -${damage} HP (Reduced by ${totalDefense}%)`, ...prev].slice(0, 5));
    setTimeout(() => setIsTakingDamage(false), 500);
  };

  useEffect(() => {
    if (playerHp <= 0 && battleState === 'combat') {
      setBattleState('defeat');
      setTimeout(onDefeat, 2000);
    }
  }, [playerHp, battleState, onDefeat]);

  const executeAttack = () => {
    if (battleState !== 'combat' || repCount <= 0) return;
    
    soundService.play('click');
    setIsHitting(true);
    const damage = repCount;
    const newHp = Math.max(0, monsterHp - damage);
    setMonsterHp(newHp);
    setBattleLog(prev => [`YOU HIT FOR ${damage} DMG!`, ...prev].slice(0, 5));
    setRepCount(0);
    
    setMonsterTimer(prev => Math.min(12, prev + 2));

    setTimeout(() => {
      setIsHitting(false);
      if (newHp <= 0) {
        setBattleState('victory');
        soundService.play('success');
        // Delay the loot animation for impact
        setTimeout(() => setShowLootAnim(true), 800);
      }
    }, 300);
  };

  if (battleState === 'victory') {
    return (
      <div className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center p-8 font-gaming animate-[fade-in_0.8s_ease-out]">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle,rgba(251,191,36,0.15)_0%,transparent_70%)]" />
        
        <div className="relative mb-6">
          <Trophy size={80} className="text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.5)] animate-bounce" />
          {showLootAnim && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center animate-[loot-fly_1.5s_ease-in-out_forwards] shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                <Package size={24} className="text-black" />
              </div>
            </div>
          )}
        </div>
        
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2 italic text-center">DUNGEON CLEAR</h1>
        <p className="text-emerald-400 text-[10px] tracking-[0.5em] uppercase mb-12">Area Purified • Bio-Metrics Optimized</p>

        <div className="w-full max-w-sm space-y-3 mb-12">
           <div className="glass-panel rounded-2xl p-5 border-yellow-500/30 flex items-center justify-between animate-[fade-in-up_0.5s_ease-out_forwards] [animation-delay:0.2s] opacity-0">
              <div>
                <p className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">XP Reward</p>
                <p className="text-xl font-black text-yellow-400">+{dungeon.xpReward} XP</p>
              </div>
              <Zap size={20} className="text-yellow-500" />
           </div>

           <div className="glass-panel rounded-2xl p-5 border-cyan-500/30 flex items-center justify-between animate-[fade-in-up_0.5s_ease-out_forwards] [animation-delay:0.4s] opacity-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                   <Package size={20} className="text-cyan-400" />
                   <Sparkles size={10} className="absolute -top-1 -right-1 text-white animate-pulse" />
                </div>
                <div>
                  <p className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Gear Looted</p>
                  <p className="text-sm font-bold text-white uppercase tracking-wider">Tactical {dungeon.targetMuscles[0]} Shard</p>
                </div>
              </div>
           </div>
        </div>

        <button 
          onClick={() => onVictory(dungeon.xpReward, dungeon.targetMuscles)}
          className="w-full max-w-xs py-5 bg-white text-black font-black uppercase tracking-[0.3em] rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          COLLECT & EXIT <ChevronRight size={20} />
        </button>

        <style>{`
          @keyframes loot-fly {
            0% { transform: scale(0) translate(0, 0); opacity: 0; }
            20% { transform: scale(1.5) translate(0, -20px); opacity: 1; }
            100% { transform: scale(0.2) translate(0, 500px); opacity: 0; }
          }
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    );
  }

  const monsterProgress = (monsterHp / dungeon.monsterHp) * 100;
  const playerProgress = (playerHp / playerMaxHp) * 100;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col bg-[#080000] p-6 font-gaming animate-[fade-in_0.5s_ease-out] ${isTakingDamage ? 'animate-[shake_0.1s_ease-in-out_infinite]' : ''}`}>
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.1)_1px,transparent_1px)] bg-[length:40px_40px]" />
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-4 mb-10">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-center text-[8px] font-bold text-cyan-400">
            <span>PLAYER HP</span>
            <span>{playerHp}/{playerMaxHp}</span>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full border border-zinc-800 overflow-hidden">
             <div className="h-full bg-cyan-500 transition-all duration-300" style={{ width: `${playerProgress}%` }} />
          </div>
          <div className="flex gap-1 mt-1">
             {Object.entries(equippedGear).map(([type, gear]) => (
                <div key={type} className="w-4 h-4 rounded-sm bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[8px]" title={gear?.name}>
                   {gear ? gear.icon : '•'}
                </div>
             ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 items-end">
          <div className="flex justify-between w-full items-center text-[8px] font-bold text-red-500">
            <span>{monsterHp}/{dungeon.monsterHp}</span>
            <span>BOSS HP</span>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full border border-zinc-800 overflow-hidden w-full">
             <div className="h-full bg-red-600 transition-all duration-300 ml-auto" style={{ width: `${monsterProgress}%` }} />
          </div>
          <span className="text-[7px] text-zinc-600 uppercase tracking-widest mt-1">{dungeon.monsterName}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative">
         <div className={`relative w-64 h-64 transition-all duration-150 ${isHitting ? 'scale-110 blur-[1px]' : ''} ${isTakingDamage ? 'scale-90 opacity-40' : ''}`}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <Crosshair size={200} className={`opacity-10 transition-colors ${monsterTimer < 5 ? 'text-red-500 opacity-30 animate-pulse' : 'text-zinc-500'}`} />
            </div>

            <div className={`w-full h-full rounded-full border-2 ${isHitting ? 'border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)]' : 'border-zinc-800'} overflow-hidden bg-black relative`}>
              <img src={dungeon.monsterImage} className={`w-full h-full object-cover transition-all grayscale opacity-50 ${isHitting ? 'brightness-150' : ''}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            <svg className="absolute inset-0 -rotate-90 pointer-events-none" width="100%" height="100%">
               <circle 
                  cx="50%" cy="50%" r="126" fill="transparent" stroke="rgba(255,0,0,0.1)" strokeWidth="4"
               />
               <circle 
                  cx="50%" cy="50%" r="126" fill="transparent" stroke="#dc2626" strokeWidth="4"
                  strokeDasharray="792"
                  strokeDashoffset={792 - (792 * (monsterTimer / 12))}
                  className="transition-all duration-1000"
               />
            </svg>
         </div>

         <div className="absolute top-0 flex flex-col items-center gap-1">
            <div className={`px-4 py-1 rounded-full border text-[10px] font-bold tracking-[0.2em] transition-all ${monsterTimer < 5 ? 'bg-red-600 text-white border-red-400 animate-pulse' : 'bg-black text-zinc-500 border-zinc-800'}`}>
              INCOMING: {monsterTimer}s
            </div>
         </div>
      </div>

      <div className="relative z-10 pb-10 space-y-4">
        <div className="glass-panel p-5 rounded-3xl border-zinc-800 bg-zinc-950/50">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Sword size={18} className="text-red-500" />
              <span className="text-xs text-white font-bold tracking-widest uppercase">{dungeon.attackMove} Protocol</span>
            </div>
            <span className="text-[9px] text-zinc-500 uppercase tracking-[0.2em]">Prep Attack Pool</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
             <button onClick={() => setRepCount(Math.max(0, repCount - 1))} className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-400 active:bg-zinc-800">
               <Minus size={20} />
             </button>
             <div className="flex-1 text-center bg-black border border-zinc-800 rounded-2xl py-4 relative">
                <span className="text-4xl font-black text-white">{repCount}</span>
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 bg-red-600 text-[7px] text-white font-black rounded">REPS</span>
             </div>
             <button onClick={() => setRepCount(repCount + 1)} className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-cyan-400 active:bg-zinc-800">
               <Plus size={20} />
             </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
             {[5, 10, 20].map(val => (
                <button 
                  key={val} 
                  onClick={() => { soundService.play('click'); setRepCount(prev => prev + val); }}
                  className="py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-[10px] text-zinc-500 uppercase font-black active:scale-95 transition-all"
                >
                  +{val} REPS
                </button>
             ))}
          </div>

          <button 
            onClick={executeAttack}
            disabled={repCount <= 0}
            className="w-full py-6 bg-red-600 text-white rounded-2xl shadow-[0_10px_40px_rgba(220,38,38,0.3)] hover:bg-red-500 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-20 disabled:grayscale"
          >
            <span className="text-lg font-black tracking-[0.3em] uppercase italic">EXECUTE STRIKE</span>
            <Sword size={24} />
          </button>
        </div>

        <div className="bg-black border border-zinc-900 p-2 rounded-xl h-14 overflow-hidden flex flex-col-reverse gap-0.5">
           {battleLog.map((log, i) => (
             <div key={i} className={`flex items-center gap-2 text-[7px] font-bold uppercase tracking-widest ${i === 0 ? 'text-red-400' : 'text-zinc-700'}`}>
                <AlertCircle size={8} /> {log}
             </div>
           ))}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-4px, 2px); }
          50% { transform: translate(4px, -2px); }
          75% { transform: translate(-4px, -2px); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default DungeonBattle;
