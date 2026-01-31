
import React from 'react';
import { Rank, Gear } from '../types';

interface CharacterModelProps {
  level: number;
  rank: Rank;
  equippedGear?: Partial<Record<Gear['type'], Gear>>;
  className?: string;
}

const CharacterModel: React.FC<CharacterModelProps> = ({ level, rank, equippedGear, className = "" }) => {
  const getRankColor = () => {
    switch (rank) {
      case Rank.BRONZE: return '#b45309';
      case Rank.SILVER: return '#94a3b8';
      case Rank.GOLD: return '#eab308';
      case Rank.PLATINUM: return '#22d3ee';
      case Rank.DIAMOND: return '#3b82f6';
      case Rank.MASTER: return '#c026d3';
      default: return '#71717a';
    }
  };

  const getRarityGlow = (rarity?: Gear['rarity']) => {
    switch (rarity) {
      case 'Legendary': return 'url(#legendary-glow)';
      case 'Rare': return 'url(#gear-glow)';
      default: return 'none';
    }
  };

  const getRarityOpacity = (rarity?: Gear['rarity']) => {
    switch (rarity) {
      case 'Legendary': return '1';
      case 'Rare': return '0.8';
      default: return '0.6';
    }
  };

  const rankColor = getRankColor();
  const muscleScale = 1 + (level / 100) * 0.2;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <div className={`w-56 h-56 border border-dashed rounded-full border-cyan-500 animate-[spin_30s_linear_infinite]`} />
      </div>

      <svg width="200" height="300" viewBox="0 0 200 300" className="relative z-10 overflow-visible drop-shadow-2xl">
        <defs>
          <filter id="gear-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="legendary-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.5 0" />
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <g className="character-idle-group" style={{ transformOrigin: '100px 150px' }}>
          <g transform={`translate(100, 150) scale(${muscleScale}) translate(-100, -150)`}>
            
            {/* Base Body Silhouette */}
            <path 
              d="M90 55 L110 55 L125 65 L150 80 L140 120 L125 150 L115 210 L130 280 L110 285 L90 285 L70 280 L85 210 L75 150 L60 120 L50 80 L75 65 Z" 
              fill="#09090b" 
              stroke={rankColor} 
              strokeWidth="2"
              className="transition-all duration-700"
            />
            
            {/* Head */}
            <path d="M90 45 Q90 25 100 25 Q110 25 110 45 L106 55 L94 55 Z" fill="#09090b" stroke={rankColor} strokeWidth="2" />

            {/* DYNAMIC ARMOR PIECES */}
            
            {/* Helmet Slot */}
            {equippedGear?.Helmet && (
              <g filter={getRarityGlow(equippedGear.Helmet.rarity)}>
                <path d="M92 32 L108 32 L112 45 L88 45 Z" fill={rankColor} opacity={getRarityOpacity(equippedGear.Helmet.rarity)} />
                <rect x="94" y="38" width="12" height="2" fill="white" className="animate-pulse" />
              </g>
            )}

            {/* Chest Slot */}
            {equippedGear?.Chest && (
              <g filter={getRarityGlow(equippedGear.Chest.rarity)}>
                <path d="M80 70 L120 70 L125 130 L100 150 L75 130 Z" fill={rankColor} opacity={getRarityOpacity(equippedGear.Chest.rarity)} />
                <path d="M85 75 L115 75 L118 120 L100 135 L82 120 Z" fill="#ffffff" fillOpacity="0.1" />
              </g>
            )}

            {/* Arms Slot (Pauldrons and Gauntlets) */}
            {equippedGear?.Arms && (
              <g filter={getRarityGlow(equippedGear.Arms.rarity)}>
                {/* Shoulders */}
                <path d="M45 75 L70 65 L85 100 L50 110 Z" fill={rankColor} opacity={getRarityOpacity(equippedGear.Arms.rarity)} />
                <path d="M155 75 L130 65 L115 100 L150 110 Z" fill={rankColor} opacity={getRarityOpacity(equippedGear.Arms.rarity)} />
                {/* Forearms */}
                <rect x="55" y="115" width="12" height="25" fill={rankColor} opacity={getRarityOpacity(equippedGear.Arms.rarity)} />
                <rect x="133" y="115" width="12" height="25" fill={rankColor} opacity={getRarityOpacity(equippedGear.Arms.rarity)} />
              </g>
            )}

            {/* Legs Slot (Greaves) */}
            {equippedGear?.Legs && (
              <g filter={getRarityGlow(equippedGear.Legs.rarity)}>
                <path d="M72 215 L88 215 L82 275 L68 275 Z" fill={rankColor} opacity={getRarityOpacity(equippedGear.Legs.rarity)} />
                <path d="M128 215 L112 215 L118 275 L132 275 Z" fill={rankColor} opacity={getRarityOpacity(equippedGear.Legs.rarity)} />
              </g>
            )}

            {/* Core Element (Rank Level Indicator) */}
            <circle cx="100" cy="115" r="4" fill={rankColor} filter="url(#gear-glow)" />
            {rank === Rank.MASTER && (
              <circle cx="100" cy="115" r="8" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" className="animate-[spin_2s_linear_infinite]" />
            )}
          </g>
        </g>
      </svg>
      
      <div className="absolute -bottom-4 bg-zinc-950 px-4 py-1.5 rounded-full border border-zinc-800 text-[10px] font-gaming text-zinc-500 uppercase tracking-widest flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        ACTIVE LOADOUT: <span className="text-cyan-400 font-bold">{Object.keys(equippedGear || {}).length} PIECES</span>
      </div>

      <style>{`
        @keyframes char-idle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .character-idle-group {
          animation: char-idle 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CharacterModel;
