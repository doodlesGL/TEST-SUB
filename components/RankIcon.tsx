
import React from 'react';
import { Rank } from '../types';

interface RankIconProps {
  rank: Rank;
  size?: number;
  className?: string;
}

const RankIcon: React.FC<RankIconProps> = ({ rank, size = 24, className = "" }) => {
  const getIconContent = () => {
    switch (rank) {
      case Rank.BRONZE:
        return (
          <g>
            <path d="M12 2L4 7v6c0 5.5 3.5 10.3 8 12 4.5-1.7 8-6.5 8-12V7l-8-5z" fill="currentColor" fillOpacity="0.3" />
            <path d="M12 4l6 4v5c0 4.5-2.5 8.5-6 10-3.5-1.5-6-5.5-6-10V8l6-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case Rank.SILVER:
        return (
          <g>
            <path d="M12 2L2 12l10 10 10-10L12 2z" fill="currentColor" fillOpacity="0.2" />
            <path d="M12 4l8 8-8 8-8-8 8-8z" stroke="currentColor" strokeWidth="2" />
            <path d="M12 8l4 4-4 4-4-4 4-4z" fill="currentColor" />
          </g>
        );
      case Rank.GOLD:
        return (
          <g>
            <path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7l3-7z" fill="currentColor" fillOpacity="0.3" />
            <path d="M12 3l2.5 6h6.5l-5 4 2 6.5-6-4.5-6 4.5 2-6.5-5-4h6.5L12 3z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </g>
        );
      case Rank.PLATINUM:
        return (
          <g>
            <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" fill="currentColor" fillOpacity="0.2" />
            <path d="M12 5l7 4v6l-7 4-7-4V9l7-4z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 8l4 2.5v3l-4 2.5-4-2.5v-3L12 8z" fill="currentColor" />
            <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 1" />
          </g>
        );
      case Rank.DIAMOND:
        return (
          <g>
            <path d="M12 2L3 10l9 12 9-12-9-8z" fill="currentColor" fillOpacity="0.3" />
            <path d="M12 4L5 10l7 9.5 7-9.5-7-6z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 7l4 3-4 5.5-4-5.5 4-3z" fill="currentColor" />
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.2" strokeDasharray="2 1" />
          </g>
        );
      case Rank.MASTER:
        return (
          <g>
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" className="animate-spin" style={{transformOrigin: '12px 12px'}} />
            <path d="M12 3l2.5 6.5 7 .5-5 5 1.5 7-6-4-6 4 1.5-7-5-5 7-.5L12 3z" fill="currentColor" fillOpacity="0.4" />
            <path d="M12 6l1.5 4 4.5.5-3.5 3.5 1 4.5-3.5-2.5-3.5 2.5 1-4.5-3.5-3.5 4.5-.5L12 6z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 12h4M12 10v4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </g>
        );
      default:
        return <circle cx="12" cy="12" r="10" fill="currentColor" />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {getIconContent()}
    </svg>
  );
};

export default RankIcon;
