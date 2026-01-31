
import React from 'react';
import { Rank } from '../types';
import RankIcon from './RankIcon';

interface RankBadgeProps {
  rank: Rank;
  className?: string;
}

const RankBadge: React.FC<RankBadgeProps> = ({ rank, className = "" }) => {
  const getRankTheme = () => {
    switch (rank) {
      case Rank.BRONZE:
        return {
          primary: "#b45309",
          secondary: "#78350f",
          text: "#fef3c7",
          glow: "rgba(180, 83, 9, 0.4)",
          label: "BRONZE"
        };
      case Rank.SILVER:
        return {
          primary: "#94a3b8",
          secondary: "#475569",
          text: "#f1f5f9",
          glow: "rgba(148, 163, 184, 0.4)",
          label: "SILVER"
        };
      case Rank.GOLD:
        return {
          primary: "#fbbf24",
          secondary: "#b45309",
          text: "#451a03",
          glow: "rgba(251, 191, 36, 0.5)",
          label: "GOLD"
        };
      case Rank.PLATINUM:
        return {
          primary: "#22d3ee",
          secondary: "#0891b2",
          text: "#083344",
          glow: "rgba(34, 211, 238, 0.6)",
          label: "PLATINUM"
        };
      case Rank.DIAMOND:
        return {
          primary: "#3b82f6",
          secondary: "#1e3a8a",
          text: "#ffffff",
          glow: "rgba(59, 130, 246, 0.7)",
          label: "DIAMOND"
        };
      case Rank.MASTER:
        return {
          primary: "#c026d3",
          secondary: "#4c0519",
          text: "#ffffff",
          glow: "rgba(192, 38, 211, 0.8)",
          label: "MASTER"
        };
      default:
        return {
          primary: "#71717a",
          secondary: "#3f3f46",
          text: "#ffffff",
          glow: "rgba(0,0,0,0)",
          label: "RANK"
        };
    }
  };

  const theme = getRankTheme();
  const badgeId = `badge-grad-${rank.toLowerCase()}`;

  return (
    <div className={`relative inline-block ${className}`}>
      <svg width="140" height="36" viewBox="0 0 140 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="overflow-visible filter drop-shadow-lg">
        <defs>
          <linearGradient id={badgeId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.primary} />
            <stop offset="100%" stopColor={theme.secondary} />
          </linearGradient>
          
          <filter id="glow-badge">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <mask id="text-mask">
            <rect x="0" y="0" width="140" height="36" fill="white" />
          </mask>
        </defs>

        {/* Outer Frame Shape */}
        {rank === Rank.MASTER ? (
          <path 
            d="M10 6 L130 6 L140 18 L130 30 L10 30 L0 18 Z" 
            fill="url(#badge-grad-master)" 
            stroke="#f5d0fe" 
            strokeWidth="1"
            className="animate-pulse"
          />
        ) : (
          <path 
            d="M5 4 L135 4 L140 18 L135 32 L5 32 L0 18 Z" 
            fill={`url(#${badgeId})`}
            stroke="white" 
            strokeOpacity="0.1" 
            strokeWidth="1"
          />
        )}

        {/* Rank Specific Decorative Elements */}
        {rank === Rank.GOLD && (
           <>
             <path d="M2 18 L10 4 M138 18 L130 4" stroke="#fef3c7" strokeWidth="2" strokeLinecap="round" />
           </>
        )}

        {rank === Rank.PLATINUM && (
          <path d="M0 18 L10 4 M140 18 L130 4" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />
        )}

        {rank === Rank.MASTER && (
          <>
            <circle cx="20" cy="18" r="14" stroke="#f5d0fe" strokeWidth="0.5" strokeDasharray="2 2" className="animate-[spin_4s_linear_infinite]" />
            <circle cx="120" cy="18" r="14" stroke="#f5d0fe" strokeWidth="0.5" strokeDasharray="2 2" className="animate-[spin_4s_linear_infinite_reverse]" />
          </>
        )}

        {/* Content Area */}
        <g transform="translate(10, 8)">
          <foreignObject width="120" height="20">
            <div className="flex items-center justify-center gap-2 h-full">
              <RankIcon rank={rank} size={14} className="text-white drop-shadow-md" />
              <span className="font-gaming text-[10px] font-black tracking-[0.2em] text-white uppercase drop-shadow-md">
                {theme.label}
              </span>
            </div>
          </foreignObject>
        </g>
        
        {/* Shimmer Sweep */}
        <rect x="-100" y="0" width="40" height="36" fill="white" fillOpacity="0.2" transform="skewX(-20)">
           <animate attributeName="x" from="-100" to="250" dur="3s" repeatCount="indefinite" />
        </rect>
      </svg>
      
      {/* Absolute Overlays for extra flair */}
      {rank === Rank.DIAMOND && (
        <div className="absolute inset-0 bg-white/5 animate-pulse pointer-events-none rounded-full blur-xl" />
      )}
    </div>
  );
};

export default RankBadge;
