
import { Rank, Workout, LeaderboardEntry, Dungeon, Gear } from './types';

export const XP_PER_LEVEL = 1000;

export const RANK_THRESHOLDS: Record<Rank, number> = {
  [Rank.BRONZE]: 0,
  [Rank.SILVER]: 5,
  [Rank.GOLD]: 15,
  [Rank.PLATINUM]: 30,
  [Rank.DIAMOND]: 50,
  [Rank.MASTER]: 80,
};

export const GEAR_POOL: Gear[] = [
  { id: 'g1', name: 'Scrap Metal Helmet', type: 'Helmet', rarity: 'Common', bonus: 5, icon: '🪖' },
  { id: 'g2', name: 'Nano-Fiber Chestplate', type: 'Chest', rarity: 'Rare', bonus: 15, icon: '🛡️' },
  { id: 'g3', name: 'Power Bracers', type: 'Arms', rarity: 'Common', bonus: 5, icon: '🧤' },
  { id: 'g4', name: 'Titanium Greaves', type: 'Legs', rarity: 'Legendary', bonus: 25, icon: '🦿' },
  { id: 'g5', name: 'Neon Visor', type: 'Helmet', rarity: 'Rare', bonus: 10, icon: '🥽' },
];

export const DUNGEONS: Dungeon[] = [
  {
    id: 'd1',
    name: 'The Iron Pits',
    monsterName: 'Pectoral Titan',
    monsterImage: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=400',
    monsterHp: 50,
    monsterAttack: 10,
    targetMuscles: ['Chest'],
    attackMove: 'Pushups',
    xpReward: 350,
    difficulty: 'Normal'
  },
  {
    id: 'd2',
    name: 'Core Citadel',
    monsterName: 'Abdominal Hydra',
    monsterImage: 'https://images.unsplash.com/photo-1593032465175-481ac7f402a1?auto=format&fit=crop&q=80&w=400',
    monsterHp: 100,
    monsterAttack: 20,
    targetMuscles: ['Core'],
    attackMove: 'Sit-ups',
    xpReward: 600,
    difficulty: 'Elite'
  },
  {
    id: 'd3',
    name: 'Apex Mountain',
    monsterName: 'Gluteal Golem',
    monsterImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400',
    monsterHp: 150,
    monsterAttack: 30,
    targetMuscles: ['Legs'],
    attackMove: 'Squats',
    xpReward: 1000,
    difficulty: 'Boss'
  }
];

export const WORKOUTS: Workout[] = [
  {
    id: 'w1',
    name: 'Tactical Pushups',
    description: 'Classic pushups to build chest and triceps strength.',
    xpValue: 150,
    durationMinutes: 10,
    difficulty: 'Medium',
    muscles: ['Chest', 'Triceps', 'Shoulders'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w2',
    name: 'Gravity Squats',
    description: 'Explosive bodyweight squats for powerful leg drive.',
    xpValue: 120,
    durationMinutes: 8,
    difficulty: 'Easy',
    muscles: ['Quads', 'Glutes', 'Hamstrings'],
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2158?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w3',
    name: 'The Unbreakable Plank',
    description: 'Static core stability to withstand any damage.',
    xpValue: 100,
    durationMinutes: 5,
    difficulty: 'Medium',
    muscles: ['Core', 'Abs'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w6',
    name: 'Titan Lunges',
    description: 'Deep controlled lunges to build massive lower body power.',
    xpValue: 180,
    durationMinutes: 12,
    difficulty: 'Hard',
    muscles: ['Legs', 'Glutes'],
    image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w4',
    name: 'Cyber Jumps',
    description: 'High-intensity jumping jacks for cardio optimization.',
    xpValue: 80,
    durationMinutes: 5,
    difficulty: 'Easy',
    muscles: ['Cardio', 'Full Body'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w5',
    name: 'Shadow Boxers',
    description: 'Shadow boxing for agility and upper body conditioning.',
    xpValue: 200,
    durationMinutes: 15,
    difficulty: 'Hard',
    muscles: ['Shoulders', 'Cardio', 'Arms'],
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w7',
    name: 'Zen Protocol',
    description: 'Slow mobility and stretching to reset your internal systems.',
    xpValue: 50,
    durationMinutes: 10,
    difficulty: 'Easy',
    muscles: ['Full Body', 'Flexibility'],
    image: 'https://images.unsplash.com/photo-1518611012118-2969c636022d?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'w8',
    name: 'Ghost Burpees',
    description: 'The ultimate fat-burning mission. No rest allowed.',
    xpValue: 300,
    durationMinutes: 10,
    difficulty: 'Hard',
    muscles: ['Full Body', 'Cardio', 'Abs'],
    image: 'https://images.unsplash.com/photo-1599058917232-d750c1859d7c?auto=format&fit=crop&q=80&w=400',
  },
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { username: 'ProGamerX', avatar: 'https://i.pravatar.cc/150?u=progamerx', totalXp: 95000, rank: Rank.MASTER, level: 95 },
  { username: 'LootGriz', avatar: 'https://i.pravatar.cc/150?u=lootgriz', totalXp: 82000, rank: Rank.MASTER, level: 82 },
  { username: 'ViperStrike', avatar: 'https://i.pravatar.cc/150?u=viper', totalXp: 55000, rank: Rank.DIAMOND, level: 55 },
  { username: 'NeonNinja', avatar: 'https://i.pravatar.cc/150?u=neon', totalXp: 38000, rank: Rank.PLATINUM, level: 38 },
  { username: 'BuffBard', avatar: 'https://i.pravatar.cc/150?u=bard', totalXp: 21000, rank: Rank.GOLD, level: 21 },
];

export const INITIAL_ACHIEVEMENTS = [
  { id: 'a1', name: 'First Blood', description: 'Complete your first workout.', icon: '⚔️' },
  { id: 'a2', name: '7-Day Streak', description: 'Train 7 days in a row.', icon: '🔥' },
  { id: 'a3', name: 'Legendary Status', description: 'Reach Level 50.', icon: '👑' },
  { id: 'a4', name: 'Powerhouse', description: 'Train all muscle groups in one week.', icon: '💪' },
];
