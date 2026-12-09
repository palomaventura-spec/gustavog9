export const playerStats = {
  official: {
    matches: 97,
    goals: 165,
    updatedAt: "2026-12-09",
  },

  penalties: {
    shootoutGoals: 2,
  },

  clubs: {
    botafogo: {
      total: {
        matches: 15,
        goals: 17,
      },

      football: {
        matches: 7,
        goals: 6,
      },

      futsal: {
        matches: 11,
        goals: 14,
      },
    },

    arouca: {
      total: {
        matches: 60,
        goals: 125,
      },

      futsal: {
        matches: 60,
        goals: 125,
      },
    },
  },
};

export const getAverage = (
  matches: number,
  goals: number
): number => {
  if (matches === 0) return 0;

  return Number((goals / matches).toFixed(2));
};