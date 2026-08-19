// ============================================
// AI ARENA — MOCK DATA
// ============================================

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  rank: string;
  rating: number;
  wins: number;
  losses: number;
  streak: number;
  level: number;
  xp: number;
  xpToNext: number;
  bio: string;
  badges: Badge[];
  joinedAt: string;
  country: string;
  countryFlag: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt: string;
}

export interface Battle {
  id: string;
  challenger: User;
  opponent: User;
  category: string;
  challenge: string;
  result: 'win' | 'loss' | 'draw';
  score: { challenger: number; opponent: number };
  duration: number;
  xpEarned: number;
  ratingChange: number;
  timestamp: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'legendary';
  reward: { xp: number; coins: number };
  timeLimit: number;
  attempts: number;
  maxAttempts: number;
  completedBy: number;
  expiresAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  rating: number;
  wins: number;
  winRate: number;
  change: number;
}

// ---- CURRENT USER ----
export const currentUser: User = {
  id: 'u1', username: 'NexusStrike', displayName: 'Nexus Strike', avatar: 'NS',
  rank: 'Diamond II', rating: 2847, wins: 134, losses: 48, streak: 7, level: 42,
  xp: 8420, xpToNext: 10000,
  bio: 'Creative writing specialist & poetry master. AI prompt engineer by day, arena champion by night.',
  badges: [
    { id: 'b1', name: 'Streak Master', icon: '🔥', description: '7-win streak', rarity: 'epic', earnedAt: '2026-06-28' },
    { id: 'b2', name: 'First Blood', icon: '⚡', description: 'Win your first battle', rarity: 'common', earnedAt: '2026-04-01' },
    { id: 'b3', name: 'Word Wizard', icon: '✍️', description: 'Win 100 writing battles', rarity: 'legendary', earnedAt: '2026-06-15' },
    { id: 'b4', name: 'Code Breaker', icon: '💻', description: 'Solve 50 code challenges', rarity: 'rare', earnedAt: '2026-05-20' },
    { id: 'b5', name: 'Flawless', icon: '💎', description: 'Perfect score in a battle', rarity: 'epic', earnedAt: '2026-06-01' },
    { id: 'b6', name: 'Speed Demon', icon: '🏎️', description: 'Submit in under 60 seconds', rarity: 'rare', earnedAt: '2026-05-10' },
  ],
  joinedAt: '2026-04-01', country: 'US', countryFlag: '🇺🇸',
};

// ---- OPPONENTS ----
export const players: User[] = [
  { id: 'u2', username: 'QuantumPen', displayName: 'Quantum Pen', avatar: 'QP', rank: 'Diamond I', rating: 2934, wins: 167, losses: 52, streak: 3, level: 48, xp: 9600, xpToNext: 10000, bio: 'Master of haiku and absurdist fiction.', badges: [], joinedAt: '2026-03-10', country: 'JP', countryFlag: '🇯🇵' },
  { id: 'u3', username: 'VoidCraft', displayName: 'Void Craft', avatar: 'VC', rank: 'Master', rating: 3102, wins: 210, losses: 67, streak: 5, level: 55, xp: 5500, xpToNext: 10000, bio: 'Data scientist by day, story weaver by night.', badges: [], joinedAt: '2026-02-14', country: 'DE', countryFlag: '🇩🇪' },
  { id: 'u4', username: 'StellarByte', displayName: 'Stellar Byte', avatar: 'SB', rank: 'Platinum III', rating: 2541, wins: 98, losses: 61, streak: 0, level: 35, xp: 3500, xpToNext: 10000, bio: 'Experimental poet & code artist.', badges: [], joinedAt: '2026-05-02', country: 'BR', countryFlag: '🇧🇷' },
  { id: 'u5', username: 'NeonOracle', displayName: 'Neon Oracle', avatar: 'NO', rank: 'Diamond III', rating: 2712, wins: 121, losses: 55, streak: 2, level: 40, xp: 7200, xpToNext: 10000, bio: 'Philosophy graduate. Prompt engineering is my sport.', badges: [], joinedAt: '2026-03-28', country: 'FR', countryFlag: '🇫🇷' },
];

// ---- BATTLE HISTORY ----
export const recentBattles: Battle[] = [
  { id: 'b1', challenger: currentUser, opponent: players[0], category: 'Creative Writing', challenge: 'Write a story about a robot discovering music for the first time', result: 'win', score: { challenger: 92, opponent: 78 }, duration: 287, xpEarned: 450, ratingChange: 24, timestamp: '2026-07-05T09:12:00Z' },
  { id: 'b2', challenger: currentUser, opponent: players[1], category: 'Poetry', challenge: 'Compose a haiku about the end of the internet', result: 'win', score: { challenger: 88, opponent: 71 }, duration: 142, xpEarned: 380, ratingChange: 18, timestamp: '2026-07-04T21:45:00Z' },
  { id: 'b3', challenger: currentUser, opponent: players[2], category: 'Code', challenge: 'Generate a recursive algorithm to solve the Tower of Hanoi', result: 'loss', score: { challenger: 74, opponent: 91 }, duration: 340, xpEarned: 120, ratingChange: -15, timestamp: '2026-07-04T18:30:00Z' },
  { id: 'b4', challenger: currentUser, opponent: players[3], category: 'Marketing Copy', challenge: 'Write a product launch tweet for a time-travel device', result: 'win', score: { challenger: 95, opponent: 82 }, duration: 98, xpEarned: 520, ratingChange: 31, timestamp: '2026-07-03T14:20:00Z' },
  { id: 'b5', challenger: currentUser, opponent: players[0], category: 'Philosophy', challenge: 'Argue for or against free will in 100 words', result: 'win', score: { challenger: 87, opponent: 84 }, duration: 256, xpEarned: 310, ratingChange: 12, timestamp: '2026-07-02T20:10:00Z' },
];

// ---- LEADERBOARD ----
export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, user: { ...players[1], displayName: 'Void Craft', rank: 'Grandmaster', rating: 3856, wins: 312, losses: 44 } as User, rating: 3856, wins: 312, winRate: 87.6, change: 0 },
  { rank: 2, user: { ...players[0], displayName: 'Aether Core', avatar: 'AC', rank: 'Grandmaster', rating: 3741, wins: 298, losses: 51 } as User, rating: 3741, wins: 298, winRate: 85.4, change: 1 },
  { rank: 3, user: { ...players[3], displayName: 'Nova Flux', avatar: 'NF', rank: 'Grandmaster', rating: 3698, wins: 274, losses: 59 } as User, rating: 3698, wins: 274, winRate: 82.3, change: -1 },
  { rank: 4, user: { ...players[2], displayName: 'Pixel Sage', avatar: 'PS', rank: 'Master', rating: 3512, wins: 241, losses: 62 } as User, rating: 3512, wins: 241, winRate: 79.5, change: 2 },
  { rank: 5, user: { id: 'u6', username: 'CryptoMuse', displayName: 'Crypto Muse', avatar: 'CM', rank: 'Master', rating: 3489, wins: 225, losses: 71, streak: 1, level: 52, xp: 5200, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'KR', countryFlag: '🇰🇷' }, rating: 3489, wins: 225, winRate: 76.0, change: -2 },
  { rank: 6, user: { id: 'u7', username: 'OmegaScript', displayName: 'Omega Script', avatar: 'OS', rank: 'Diamond I', rating: 3204, wins: 198, losses: 78, streak: 0, level: 48, xp: 8100, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'GB', countryFlag: '🇬🇧' }, rating: 3204, wins: 198, winRate: 71.7, change: 3 },
  { rank: 7, user: { id: 'u8', username: 'LunarType', displayName: 'Lunar Type', avatar: 'LT', rank: 'Diamond I', rating: 3156, wins: 187, losses: 84, streak: 0, level: 45, xp: 6300, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'CA', countryFlag: '🇨🇦' }, rating: 3156, wins: 187, winRate: 69.0, change: 0 },
  { rank: 8, user: { id: 'u9', username: 'PrismWave', displayName: 'Prism Wave', avatar: 'PW', rank: 'Diamond II', rating: 2991, wins: 165, losses: 88, streak: 0, level: 43, xp: 4700, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'AU', countryFlag: '🇦🇺' }, rating: 2991, wins: 165, winRate: 65.2, change: -3 },
  { rank: 9, user: { id: 'u10', username: 'ZephyrCode', displayName: 'Zephyr Code', avatar: 'ZC', rank: 'Diamond II', rating: 2918, wins: 154, losses: 91, streak: 0, level: 41, xp: 3900, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'IN', countryFlag: '🇮🇳' }, rating: 2918, wins: 154, winRate: 62.9, change: 1 },
  { rank: 10, user: currentUser, rating: 2847, wins: 134, winRate: 73.6, change: 2 },
  { rank: 11, user: { id: 'u11', username: 'EchoVerse', displayName: 'Echo Verse', avatar: 'EV', rank: 'Diamond III', rating: 2801, wins: 131, losses: 68, streak: 0, level: 39, xp: 2800, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'MX', countryFlag: '🇲🇽' }, rating: 2801, wins: 131, winRate: 65.8, change: -1 },
  { rank: 12, user: { id: 'u12', username: 'FluxPoint', displayName: 'Flux Point', avatar: 'FP', rank: 'Diamond III', rating: 2755, wins: 119, losses: 72, streak: 0, level: 37, xp: 6500, xpToNext: 10000, bio: '', badges: [], joinedAt: '', country: 'SE', countryFlag: '🇸🇪' }, rating: 2755, wins: 119, winRate: 62.3, change: 0 },
];

// ---- CHALLENGES ----
export const dailyChallenges: Challenge[] = [
  { id: 'dc1', title: 'Midnight Sonnet', description: 'Write a Shakespearean sonnet about artificial intelligence dreaming. Must follow ABAB CDCD EFEF GG rhyme scheme.', category: 'Poetry', difficulty: 'hard', reward: { xp: 1500, coins: 750 }, timeLimit: 600, attempts: 0, maxAttempts: 3, completedBy: 847, expiresAt: '2026-07-06T00:00:00Z' },
  { id: 'dc2', title: 'Algorithm Alchemist', description: 'Generate the most elegant sorting algorithm implementation in any language that you can describe to an AI in pure English.', category: 'Code', difficulty: 'medium', reward: { xp: 800, coins: 400 }, timeLimit: 300, attempts: 1, maxAttempts: 3, completedBy: 1923, expiresAt: '2026-07-06T00:00:00Z' },
  { id: 'dc3', title: 'The Last Ad', description: 'Create a product advertisement for a company selling memories. Target audience: people with nostalgia disorders.', category: 'Marketing', difficulty: 'easy', reward: { xp: 400, coins: 200 }, timeLimit: 180, attempts: 2, maxAttempts: 3, completedBy: 3412, expiresAt: '2026-07-06T00:00:00Z' },
];

// ---- BATTLE CATEGORIES ----
export const battleCategories = [
  { id: 'creative', name: 'Creative Writing', icon: '✍️', description: 'Short stories, fiction, narrative', color: 'var(--primary-light)' },
  { id: 'poetry', name: 'Poetry', icon: '🎭', description: 'Sonnets, haiku, free verse', color: 'var(--accent)' },
  { id: 'code', name: 'Code', icon: '💻', description: 'Algorithms, functions, systems', color: 'var(--success)' },
  { id: 'marketing', name: 'Marketing Copy', icon: '📣', description: 'Ads, emails, slogans', color: 'var(--gold)' },
  { id: 'philosophy', name: 'Philosophy', icon: '🧠', description: 'Arguments, thought experiments', color: 'var(--primary)' },
  { id: 'humor', name: 'Comedy', icon: '😂', description: 'Jokes, satire, roasts', color: '#EC4899' },
  { id: 'science', name: 'Science Fiction', icon: '🚀', description: 'Futurism, speculative fiction', color: '#06B6D4' },
  { id: 'debate', name: 'Debate', icon: '⚖️', description: 'Persuasive arguments', color: '#F59E0B' },
];

// ---- LIVE STATS ----
export const liveStats = { activeBattles: 1847, playersOnline: 12493, battlesToday: 28341, totalBattles: 4823901 };

// ---- BATTLE CHALLENGES ----
export const battleChallenges = [
  'Write a 3-sentence horror story about a sentient calculator.',
  'Describe the color blue to someone who has been blind since birth.',
  'Write a product review for a time machine from a dissatisfied customer.',
  'Create a bedtime story for an insomniac astronaut orbiting a dying star.',
  'Write the terms & conditions for a deal with the devil.',
];

// ---- AI JUDGE FEEDBACK ----
export const aiJudgeFeedback = {
  winner: { creativity: 94, accuracy: 89, style: 92, impact: 96, overall: 92, feedback: 'Exceptional command of narrative tension. The unexpected twist demonstrated masterful subversion of genre expectations. Vocabulary choice is precise and evocative.' },
  loser: { creativity: 71, accuracy: 84, style: 68, impact: 72, overall: 74, feedback: 'Solid technical execution with good structural awareness. However, the opening lacks a strong hook, and the metaphor feels slightly forced. Consider more unexpected imagery.' },
};

// ---- COACH TIPS ----
export const coachTips = [
  { category: 'Creative Writing', tip: 'Start with sensory details — smell and touch create the most vivid immersion.', score: '+12% win rate' },
  { category: 'Poetry', tip: 'Use concrete nouns over abstract concepts. "The rusted anchor" beats "heavy sadness".', score: '+8% win rate' },
  { category: 'Code', tip: 'Ask the AI to explain its reasoning before writing code. It improves accuracy by 23%.', score: '+23% accuracy' },
  { category: 'Marketing', tip: 'Lead with the transformation, not the product. Emotion converts first.', score: '+15% impact' },
  { category: 'General', tip: 'Structure your prompt: Context → Task → Constraints → Output format.', score: '+18% overall' },
];

// ---- NOTIFICATIONS ----
export const notifications = [
  { id: 'n1', type: 'challenge', message: 'QuantumPen challenged you to a Poetry battle!', time: '2 min ago', read: false },
  { id: 'n2', type: 'achievement', message: 'You earned the "Streak Master" badge!', time: '1 hour ago', read: false },
  { id: 'n3', type: 'result', message: 'Your daily challenge score was 94/100', time: '3 hours ago', read: true },
  { id: 'n4', type: 'rank', message: 'You climbed to Diamond II!', time: '1 day ago', read: true },
];

// ---- RANK TIERS ----
export const rankTiers = [
  { name: 'Bronze', icon: '🥉', color: '#C97C3A', minRating: 0 },
  { name: 'Silver', icon: '🥈', color: '#94A3B8', minRating: 1000 },
  { name: 'Gold', icon: '🥇', color: '#F59E0B', minRating: 1500 },
  { name: 'Platinum', icon: '💿', color: '#06B6D4', minRating: 2000 },
  { name: 'Diamond', icon: '💎', color: '#A855F7', minRating: 2500 },
  { name: 'Master', icon: '⚔️', color: '#EF4444', minRating: 3000 },
  { name: 'Grandmaster', icon: '👑', color: '#F59E0B', minRating: 3500 },
];
