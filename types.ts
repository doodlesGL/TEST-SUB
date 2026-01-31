
export enum Rank {
  BRONZE = 'Bronze',
  SILVER = 'Silver',
  GOLD = 'Gold',
  PLATINUM = 'Platinum',
  DIAMOND = 'Diamond',
  MASTER = 'Master'
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: number;
}

export interface Gear {
  id: string;
  name: string;
  type: 'Helmet' | 'Chest' | 'Arms' | 'Legs';
  rarity: 'Common' | 'Rare' | 'Legendary';
  bonus: number; // Defensive reduction percentage
  icon: string;
}

export interface UserProfile {
  username: string;
  avatar: string;
  level: number;
  xp: number;
  totalXp: number;
  streak: number;
  lastWorkoutDate?: string;
  rank: Rank;
  achievements: Achievement[];
  muscleFocus: Record<string, number>;
  inventory: Gear[];
  equippedGear: Partial<Record<Gear['type'], Gear>>;
  maxHp: number;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  xpValue: number;
  durationMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  muscles: string[];
  image: string;
}

export interface Dungeon {
  id: string;
  name: string;
  monsterName: string;
  monsterImage: string;
  monsterHp: number;
  monsterAttack: number;
  targetMuscles: string[];
  attackMove: string;
  xpReward: number;
  difficulty: 'Normal' | 'Elite' | 'Boss';
}

export interface LeaderboardEntry {
  username: string;
  avatar: string;
  totalXp: number;
  rank: Rank;
  level: number;
}
