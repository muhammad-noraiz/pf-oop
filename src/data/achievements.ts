export type Achievement = {
  id: string;
  title: string;
  description: string;
  requirement: number;
  emoji: string;
};

export const achievements: Achievement[] = [
  {
    id: 'first-step',
    title: 'First Step',
    description: 'Complete your first lesson.',
    requirement: 1,
    emoji: '★'
  },
  {
    id: 'fundamentals-friend',
    title: 'Fundamentals Friend',
    description: 'Complete 4 lessons.',
    requirement: 4,
    emoji: '◆'
  },
  {
    id: 'oop-explorer',
    title: 'OOP Explorer',
    description: 'Complete 8 lessons.',
    requirement: 8,
    emoji: '●'
  },
  {
    id: 'code-mentor',
    title: 'Code Mentor',
    description: 'Complete 12 lessons.',
    requirement: 12,
    emoji: '✦'
  },
  {
    id: 'quest-master',
    title: 'Quest Master',
    description: 'Complete every lesson.',
    requirement: 15,
    emoji: '✓'
  }
];
