
import React, { useState, useEffect } from 'react';
import { Workout } from '../types';
import { AlertTriangle, Zap, ShieldCheck } from 'lucide-react';
import { soundService } from '../services/soundService';

interface WorkoutSessionProps {
  workout: Workout;
  onComplete: () => void;
  onCancel: () => void;
}

const WorkoutSession: React.FC<WorkoutSessionProps> = ({ workout, onComplete, onCancel }) => {
  const [timeLeft, setTimeLeft] = useState(workout.durationMinutes * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      onComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete]);

  const toggleTimer = () => {
    soundService.play(isActive ? 'click' : 'start');
    setIsActive(!isActive);
  };

  const cancelWorkout = () => {
    soundService.play('click');
    onCancel();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = 100 - (timeLeft / (workout.durationMinutes * 60)) * 100;

  const getDifficultyIcon = () => {
    switch (workout.difficulty) {
      case 'Easy': return <ShieldCheck className="text-emerald-400" size={16} />;
      case 'Medium': return <Zap className="text-cyan-400" size={16} />;
      case 'Hard': return <AlertTriangle className="text-red-400" size={16} />;
      default: return null;
    }
  };

  const getDifficultyColor = () => {
    switch (workout.difficulty) {
      case 'Easy': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
      case 'Medium': return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10';
      case 'Hard': return 'text-red-400 border-red-500/30 bg-red-500/10';
      default: return 'text-zinc-400 border-zinc-500/30 bg-zinc-500/10';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 flex flex-col items-center gap-6 border-cyan-500/50">
        <div className="flex flex-col items-center gap-1">
          <div className={`px-3 py-1 rounded-full border flex items-center gap-2 text-[10px] font-gaming uppercase tracking-[0.2em] ${getDifficultyColor()}`}>
            {getDifficultyIcon()}
            {workout.difficulty} MISSION
          </div>
          <h2 className="text-2xl font-gaming text-cyan-400 text-center uppercase tracking-widest mt-2">{workout.name}</h2>
        </div>
        
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-zinc-800"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={552}
              strokeDashoffset={552 - (552 * progress) / 100}
              className="text-cyan-400 transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-gaming font-bold">{formatTime(timeLeft)}</span>
            <span className="text-xs text-zinc-500 font-medium tracking-widest">REMAINING</span>
          </div>
        </div>

        <div className="text-center w-full">
          <p className="text-zinc-400 mb-4 italic text-sm">"{workout.description}"</p>
          <div className="flex gap-2 justify-center flex-wrap">
            {workout.muscles.map(m => (
              <span key={m} className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-[9px] text-zinc-400 uppercase font-gaming">{m}</span>
            ))}
          </div>
        </div>

        <div className="flex w-full gap-4">
          <button 
            onClick={toggleTimer}
            className={`flex-1 py-4 rounded-xl font-gaming font-bold tracking-widest transition-all ${isActive ? 'bg-zinc-800 text-zinc-300' : 'bg-cyan-500 text-black neon-glow-cyan scale-105'}`}
          >
            {isActive ? 'PAUSE QUEST' : 'START QUEST'}
          </button>
          <button 
            onClick={cancelWorkout}
            className="px-6 py-4 rounded-xl bg-red-950/30 text-red-400 border border-red-900/50 font-gaming text-xs hover:bg-red-900/50 transition-colors"
          >
            QUIT
          </button>
        </div>

        {timeLeft > 0 && (
          <button 
            onClick={onComplete}
            className="text-zinc-500 text-[10px] font-gaming uppercase tracking-widest hover:text-cyan-400 transition-colors"
          >
            I'M FINISHED EARLY (SKIP)
          </button>
        )}
      </div>
    </div>
  );
};

export default WorkoutSession;
