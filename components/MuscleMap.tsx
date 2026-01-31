
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface MuscleMapProps {
  data: Record<string, number>;
}

const MuscleMap: React.FC<MuscleMapProps> = ({ data }) => {
  const chartData = [
    { muscle: 'Chest', value: data['Chest'] || 0 },
    { muscle: 'Back', value: data['Back'] || 0 },
    { muscle: 'Legs', value: data['Legs'] || 0 },
    { muscle: 'Core', value: data['Core'] || 0 },
    { muscle: 'Arms', value: data['Arms'] || 0 },
    { muscle: 'Shoulders', value: data['Shoulders'] || 0 },
  ];

  // Scale data slightly to make it look better on the radar
  const displayData = chartData.map(d => ({ ...d, value: Math.min(d.value * 10, 100) + 10 }));

  return (
    <div className="w-full h-48 sm:h-64 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={displayData}>
          <PolarGrid stroke="#3f3f46" />
          <PolarAngleAxis dataKey="muscle" tick={{ fill: '#a1a1aa', fontSize: 10, fontFamily: 'Orbitron' }} />
          <Radar
            name="Muscles"
            dataKey="value"
            stroke="#22d3ee"
            fill="#22d3ee"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MuscleMap;
