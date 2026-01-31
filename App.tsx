
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { 
  Trophy, 
  Dumbbell, 
  User, 
  LayoutDashboard, 
  Flame, 
  ChevronRight, 
  Activity,
  Plus,
  Zap,
  Camera as CameraIcon,
  Settings,
  AlertTriangle,
  ShieldCheck,
  Zap as ZapIcon,
  Upload,
  Volume2,
  VolumeX,
  Image as ImageIcon,
  Power,
  Target,
  Radar,
  Sword,
  Package
} from 'lucide-react';
import { Rank, UserProfile, Workout, Achievement, Dungeon, Gear } from './types';
import { 
  XP_PER_LEVEL, 
  RANK_THRESHOLDS, 
  WORKOUTS, 
  DUNGEONS,
  GEAR_POOL,
  INITIAL_LEADERBOARD,
  INITIAL_ACHIEVEMENTS 
} from './constants';
import RankBadge from './components/RankBadge';
import RankIcon from './components/RankIcon';
import MuscleMap from './components/MuscleMap';
import WorkoutSession from './components/WorkoutSession';
import DungeonBattle from './components/DungeonBattle';
import CameraModal from './components/CameraModal';
import StartupMenu from './components/StartupMenu';
import CharacterModel from './components/CharacterModel';
import { getGamerMotivation, getTacticalBriefing } from './services/geminiService';
import { soundService } from './services/soundService';

const STORAGE_KEY = 'rank_up_fitness_user_v1';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const [activeTab, setActiveTab] = useState<'dash' | 'workouts' | 'dungeons' | 'leaderboard' | 'profile' | 'inventory'>('dash');
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [activeDungeon, setActiveDungeon] = useState<Dungeon | null>(null);
  const [motivation, setMotivation] = useState<string>("Initializing HUD...");
  const [tacticalIntel, setTacticalIntel] = useState<string>("Scanning biometric data...");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.inventory) parsed.inventory = [];
        if (!parsed.equippedGear) parsed.equippedGear = {};
        if (!parsed.maxHp) parsed.maxHp = 100;
        setUser(parsed);
      } catch (e) {
        initializeNewUser();
      }
    } else {
      initializeNewUser();
    }
  }, []);

  const initializeNewUser = () => {
    const newUser: UserProfile = {
      username: "New_Recruit",
      avatar: "https://i.pravatar.cc/150?u=newplayer",
      level: 1,
      xp: 0,
      totalXp: 0,
      streak: 0,
      rank: Rank.BRONZE,
      achievements: INITIAL_ACHIEVEMENTS,
      muscleFocus: { 'Chest': 0, 'Back': 0, 'Legs': 0, 'Core': 0, 'Arms': 0, 'Shoulders': 0 },
      inventory: [GEAR_POOL[0]], // Start with one basic helmet
      equippedGear: {},
      maxHp: 100
    };
    setUser(newUser);
  };

  useEffect(() => {
    if (user && user.username !== "New_Recruit") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    soundService.toggleSound(isSoundEnabled);
  }, [isSoundEnabled]);

  useEffect(() => {
    if (user && isStarted) {
      getGamerMotivation(user.username, user.rank, user.level).then(setMotivation);
      getTacticalBriefing(user.muscleFocus).then(setTacticalIntel);
    }
  }, [user?.rank, user?.level, isStarted, user?.username, user?.muscleFocus]);

  const suggestedWorkouts = useMemo(() => {
    if (!user) return [];
    const focusEntries = Object.entries(user.muscleFocus);
    const weakest = focusEntries.sort((a, b) => a[1] - b[1])[0]?.[0];
    if (!weakest) return WORKOUTS.slice(0, 2);
    return WORKOUTS.filter(w => w.muscles.includes(weakest)).slice(0, 2);
  }, [user?.muscleFocus]);

  const handleInitiate = (username: string, isResume: boolean = false) => {
    if (user) {
      if (!isResume) {
        const freshUser: UserProfile = {
          ...user,
          username,
          level: 1,
          xp: 0,
          totalXp: 0,
          streak: 0,
          rank: Rank.BRONZE,
          muscleFocus: { 'Chest': 0, 'Back': 0, 'Legs': 0, 'Core': 0, 'Arms': 0, 'Shoulders': 0 },
          inventory: [GEAR_POOL[0]],
          equippedGear: {},
          maxHp: 100
        };
        setUser(freshUser);
      } else {
        setUser({ ...user, username });
      }
    }
    setIsStarted(true);
  };

  const changeTab = (tab: typeof activeTab) => {
    if (tab !== activeTab) {
      soundService.play('click');
      setActiveTab(tab);
    }
  };

  const equipGear = (gear: Gear) => {
    if (!user) return;
    soundService.play('click');
    setUser({
      ...user,
      equippedGear: {
        ...user.equippedGear,
        [gear.type]: gear
      }
    });
  };

  const processXpGain = (gainedXp: number, targetMuscles: string[], looted?: Gear) => {
    if (!user) return;
    
    let newXp = user.xp + gainedXp;
    let newLevel = user.level;
    let newTotalXp = user.totalXp + gainedXp;
    let didLevelUp = false;

    while (newXp >= XP_PER_LEVEL) {
      newXp -= XP_PER_LEVEL;
      newLevel += 1;
      didLevelUp = true;
    }

    if (didLevelUp) setTimeout(() => soundService.play('levelUp'), 800);

    let newRank = user.rank;
    const rankOrder = [Rank.BRONZE, Rank.SILVER, Rank.GOLD, Rank.PLATINUM, Rank.DIAMOND, Rank.MASTER];
    for (const r of rankOrder) {
      if (newLevel >= RANK_THRESHOLDS[r]) newRank = r;
    }

    const newMuscleFocus = { ...user.muscleFocus };
    targetMuscles.forEach(m => {
      newMuscleFocus[m] = (newMuscleFocus[m] || 0) + 1;
    });

    const newInventory = looted ? [...user.inventory, looted] : user.inventory;

    setUser({
      ...user,
      level: newLevel,
      xp: newXp,
      totalXp: newTotalXp,
      rank: newRank,
      muscleFocus: newMuscleFocus,
      inventory: newInventory,
      streak: user.streak + 1,
      lastWorkoutDate: new Date().toISOString(),
      maxHp: 100 + (newLevel * 15)
    });
  };

  const handleWorkoutComplete = () => {
    if (!user || !selectedWorkout) return;
    soundService.play('success');
    processXpGain(selectedWorkout.xpValue, selectedWorkout.muscles);
    setSelectedWorkout(null);
  };

  const handleDungeonVictory = (xp: number, muscles: string[]) => {
    // Drop random gear on victory logic
    const drop = Math.random() > 0.5 ? GEAR_POOL[Math.floor(Math.random() * GEAR_POOL.length)] : undefined;
    processXpGain(xp, muscles, drop);
    setActiveDungeon(null);
  };

  if (!user) return <div className="h-[100dvh] bg-black flex items-center justify-center font-gaming text-cyan-400">CONNECTING...</div>;
  if (!isStarted) return <StartupMenu onStart={handleInitiate} existingProfile={user.username !== "New_Recruit" ? user : undefined} />;

  return (
    <div className="h-[100dvh] flex flex-col max-w-md mx-auto relative overflow-hidden animate-[fade-in_1s_ease-out]">
      <header className="px-6 pt-8 pb-4 bg-black/80 backdrop-blur-md z-40 border-b border-zinc-800/50">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-cyan-400 neon-glow-cyan bg-zinc-900">
                <img src={user.avatar} className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <h1 className="font-gaming text-sm font-bold tracking-widest uppercase">{user.username}</h1>
              <div className="flex gap-2">
                 <RankBadge rank={user.rank} className="scale-75 -ml-4" />
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-emerald-400">
              <Flame size={16} fill="currentColor" />
              <span className="font-gaming text-lg font-black">{user.streak}</span>
            </div>
          </div>
        </div>

        <div className="relative h-4 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
          <div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-1000"
            style={{ width: `${(user.xp / XP_PER_LEVEL) * 100}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-between px-3">
             <span className="text-[9px] font-gaming font-bold text-white uppercase tracking-widest">LVL {user.level}</span>
             <span className="text-[9px] font-gaming font-bold text-white tracking-widest">{user.xp} XP</span>
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto custom-scrollbar">
        {activeTab === 'dash' && (
          <div className="space-y-6 pt-6">
            <div className="glass-panel rounded-2xl p-4 border-l-4 border-l-cyan-400">
              <p className="text-xs text-zinc-300 italic leading-relaxed">"{motivation}"</p>
            </div>

            <div className="glass-panel rounded-2xl p-5 border border-red-500/20 relative overflow-hidden">
               <h3 className="text-[10px] font-gaming text-red-400 uppercase tracking-[0.2em] font-bold mb-3 flex items-center gap-2">
                 <Radar size={14} /> Intelligence Suggestion
               </h3>
               <p className="text-xs text-zinc-400 mb-4">{tacticalIntel}</p>
               <div className="space-y-2">
                 {suggestedWorkouts.map(workout => (
                   <div key={workout.id} onClick={() => setSelectedWorkout(workout)} className="flex items-center justify-between bg-zinc-900/50 p-3 rounded-xl border border-zinc-800 cursor-pointer active:scale-95 transition-all">
                     <span className="text-[10px] text-white font-gaming uppercase">{workout.name}</span>
                     <ChevronRight size={14} className="text-zinc-600" />
                   </div>
                 ))}
               </div>
            </div>

            <div className="glass-panel rounded-3xl p-8 flex flex-col items-center">
              <CharacterModel level={user.level} rank={user.rank} equippedGear={user.equippedGear} />
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <MuscleMap data={user.muscleFocus} />
            </div>
          </div>
        )}

        {activeTab === 'dungeons' && (
          <div className="space-y-6 pt-6">
             <h2 className="font-gaming text-xl text-white uppercase tracking-widest">Combat Missions</h2>
             <div className="grid gap-4">
                {DUNGEONS.map(dungeon => (
                  <div key={dungeon.id} onClick={() => setActiveDungeon(dungeon)} className="glass-panel rounded-2xl overflow-hidden border-zinc-800 hover:border-red-500/50 transition-all cursor-pointer group active:scale-[0.98]">
                    <div className="h-32 relative">
                       <img src={dungeon.monsterImage} className="w-full h-full object-cover opacity-50" />
                       <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                       <div className="absolute bottom-4 left-4">
                          <h3 className="text-white font-gaming text-sm tracking-widest uppercase">{dungeon.monsterName}</h3>
                          <p className="text-[9px] text-red-400 font-bold tracking-tighter uppercase">{dungeon.difficulty} Tier • {dungeon.attackMove}</p>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-6 pt-6">
             <h2 className="font-gaming text-xl text-white uppercase tracking-widest">Inventory & Gear</h2>
             <div className="grid grid-cols-2 gap-4">
                {user.inventory.map((item, i) => {
                  const isEquipped = user.equippedGear[item.type]?.id === item.id;
                  return (
                    <div 
                      key={`${item.id}-${i}`}
                      onClick={() => equipGear(item)}
                      className={`glass-panel p-4 rounded-2xl border ${isEquipped ? 'border-cyan-400 bg-cyan-950/20' : 'border-zinc-800'} relative transition-all active:scale-95 cursor-pointer`}
                    >
                      {isEquipped && <div className="absolute top-2 right-2 p-1 bg-cyan-400 rounded-full text-black"><ShieldCheck size={10}/></div>}
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <h4 className="text-[10px] font-bold text-white uppercase mb-1">{item.name}</h4>
                      <div className="flex items-center justify-between">
                         <span className="text-[8px] text-zinc-500 uppercase">{item.type}</span>
                         <span className="text-[8px] text-cyan-400">+{item.bonus}% DEF</span>
                      </div>
                    </div>
                  );
                })}
             </div>
          </div>
        )}
        
        {activeTab === 'workouts' && (
           <div className="space-y-4 pt-6">
              <h2 className="font-gaming text-xl text-cyan-400 uppercase tracking-widest">Daily Grind</h2>
              {WORKOUTS.map(w => (
                 <div key={w.id} onClick={() => setSelectedWorkout(w)} className="glass-panel p-4 rounded-2xl flex items-center justify-between border-zinc-800 hover:border-cyan-500/50 transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400">
                          <Dumbbell size={20} />
                       </div>
                       <div>
                          <h4 className="text-xs font-gaming text-white uppercase">{w.name}</h4>
                          <span className="text-[8px] text-zinc-500 uppercase">{w.muscles.join(', ')}</span>
                       </div>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-gaming">+{w.xpValue} XP</span>
                 </div>
              ))}
           </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md glass-panel border-t border-t-zinc-800 rounded-t-3xl px-4 py-4 flex justify-between items-center z-50">
        <button onClick={() => changeTab('dash')} className={`flex flex-col items-center gap-1 ${activeTab === 'dash' ? 'text-cyan-400' : 'text-zinc-500'}`}>
          <LayoutDashboard size={18} /><span className="text-[8px] font-bold uppercase tracking-widest">Base</span>
        </button>
        <button onClick={() => changeTab('workouts')} className={`flex flex-col items-center gap-1 ${activeTab === 'workouts' ? 'text-cyan-400' : 'text-zinc-500'}`}>
          <Dumbbell size={18} /><span className="text-[8px] font-bold uppercase tracking-widest">Quest</span>
        </button>
        <button onClick={() => changeTab('dungeons')} className={`flex flex-col items-center gap-1 ${activeTab === 'dungeons' ? 'text-red-500' : 'text-zinc-500'}`}>
          <Sword size={18} /><span className="text-[8px] font-bold uppercase tracking-widest">Combat</span>
        </button>
        <button onClick={() => changeTab('inventory')} className={`flex flex-col items-center gap-1 ${activeTab === 'inventory' ? 'text-cyan-400' : 'text-zinc-500'}`}>
          <Package size={18} /><span className="text-[8px] font-bold uppercase tracking-widest">Gear</span>
        </button>
        <button onClick={() => changeTab('profile')} className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-cyan-400' : 'text-zinc-500'}`}>
          <User size={18} /><span className="text-[8px] font-bold uppercase tracking-widest">Stat</span>
        </button>
      </nav>

      {selectedWorkout && (
        <WorkoutSession workout={selectedWorkout} onComplete={handleWorkoutComplete} onCancel={() => setSelectedWorkout(null)} />
      )}

      {activeDungeon && (
        <DungeonBattle 
          dungeon={activeDungeon} 
          playerMaxHp={user.maxHp} 
          equippedGear={user.equippedGear}
          onVictory={handleDungeonVictory} 
          onFlee={() => setActiveDungeon(null)} 
          onDefeat={() => { alert("SYSTEM CRITICAL. EMERGENCY EXTRACTION INITIATED."); setActiveDungeon(null); }} 
        />
      )}
    </div>
  );
};

export default App;
