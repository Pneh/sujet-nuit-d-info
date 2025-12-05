import { create } from 'zustand';

const useGameStore = create((set) => ({
  // Resources
  resources: {
    budget: 5000, // Euros
    ecoScore: 50, // 0-100
    sovereignty: 20, // 0-100
  },

  // Progress
  level: 1,
  unlockedAreas: ['lab'], // 'lab', 'server_room', 'library', 'garden'
  completedMissions: [],

  // Player
  player: {
    name: '',
    avatar: 'fixer', // 'fixer', 'coder', 'strategist'
  },

  // Actions
  setPlayerName: (name) => set((state) => ({ player: { ...state.player, name } })),
  setAvatar: (avatar) => set((state) => ({ player: { ...state.player, avatar } })),

  updateResource: (type, amount) => set((state) => {
    const newValue = state.resources[type] + amount;
    // Clamp values
    const clampedValue = type === 'budget' ? Math.max(0, newValue) : Math.min(100, Math.max(0, newValue));

    return {
      resources: {
        ...state.resources,
        [type]: clampedValue,
      }
    };
  }),

  unlockArea: (areaId) => set((state) => {
    if (state.unlockedAreas.includes(areaId)) return state;
    return { unlockedAreas: [...state.unlockedAreas, areaId] };
  }),

  completeMission: (missionId) => set((state) => {
    if (state.completedMissions.includes(missionId)) return state;
    return { completedMissions: [...state.completedMissions, missionId] };
  }),

  // Badges
  badges: [],

  awardBadge: (badgeId) => set((state) => {
    if (state.badges.includes(badgeId)) return state;
    return { badges: [...state.badges, badgeId] };
  }),
}));

export default useGameStore;

