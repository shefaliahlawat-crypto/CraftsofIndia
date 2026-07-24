import { useState, useEffect } from 'react';
import { UserProgress, Badge } from '../types';
import { BADGES_DATA } from '../data/badgesData';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'kalakriti_user_progress_v1';

const INITIAL_PROGRESS: UserProgress = {
  xp: 120,
  level: 1,
  levelTitle: 'Navras Novice',
  streakDays: 3,
  exploredCraftIds: ['pashmina-weaving'],
  exploredStateCodes: ['JK'],
  completedStepMasterclasses: [],
  completedQuizIds: [],
  unlockedBadgeIds: []
};

export function getLevelTitle(level: number): string {
  switch (level) {
    case 1: return 'Navras Novice';
    case 2: return 'Heritage Apprentice';
    case 3: return 'Artisan Connoisseur';
    case 4: return 'Master Craftsperson';
    case 5: return 'Grand Heritage Custodian';
    default: return 'Immortal Kala Guru';
  }
}

export function calculateLevel(xp: number): { level: number; title: string; nextLevelXp: number; currentLevelXp: number } {
  // Level threshold math: Lvl 1 (0-150), Lvl 2 (150-350), Lvl 3 (350-650), Lvl 4 (650-1000), Lvl 5 (1000+)
  let level = 1;
  let currentLevelXp = 0;
  let nextLevelXp = 150;

  if (xp >= 1000) {
    level = 5;
    currentLevelXp = 1000;
    nextLevelXp = 1500;
  } else if (xp >= 650) {
    level = 4;
    currentLevelXp = 650;
    nextLevelXp = 1000;
  } else if (xp >= 350) {
    level = 3;
    currentLevelXp = 350;
    nextLevelXp = 650;
  } else if (xp >= 150) {
    level = 2;
    currentLevelXp = 150;
    nextLevelXp = 350;
  }

  return {
    level,
    title: getLevelTitle(level),
    currentLevelXp,
    nextLevelXp
  };
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved user progress:', e);
    }
    return INITIAL_PROGRESS;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    return BADGES_DATA.map(b => ({
      ...b,
      unlocked: progress.unlockedBadgeIds.includes(b.id)
    }));
  });

  const [notification, setNotification] = useState<{ title: string; message: string; xp?: number } | null>(null);

  // Save progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to store progress:', e);
    }
  }, [progress]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const addXP = (amount: number, reason: string) => {
    setProgress(prev => {
      const newXp = prev.xp + amount;
      const oldLevelInfo = calculateLevel(prev.xp);
      const newLevelInfo = calculateLevel(newXp);

      if (newLevelInfo.level > oldLevelInfo.level) {
        triggerConfetti();
        setNotification({
          title: `🎉 LEVEL UP! Level ${newLevelInfo.level}`,
          message: `You earned "${newLevelInfo.title}" title! +${amount} XP (${reason})`,
          xp: amount
        });
      } else {
        setNotification({
          title: `+${amount} XP Gained!`,
          message: reason,
          xp: amount
        });
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevelInfo.level,
        levelTitle: newLevelInfo.title
      };
    });
  };

  const markCraftExplored = (craftId: string, stateCode: string) => {
    setProgress(prev => {
      const isAlreadyCraft = prev.exploredCraftIds.includes(craftId);
      const isAlreadyState = prev.exploredStateCodes.includes(stateCode);

      if (isAlreadyCraft && isAlreadyState) return prev;

      const newCrafts = isAlreadyCraft ? prev.exploredCraftIds : [...prev.exploredCraftIds, craftId];
      const newStates = isAlreadyState ? prev.exploredStateCodes : [...prev.exploredStateCodes, stateCode];

      let bonusXP = 0;
      let reason = 'Explored new handicraft';
      if (!isAlreadyCraft) bonusXP += 40;
      if (!isAlreadyState) {
        bonusXP += 60;
        reason = `Unlocked new state (${stateCode}) heritage!`;
      }

      const updatedXP = prev.xp + bonusXP;
      const levelInfo = calculateLevel(updatedXP);

      return {
        ...prev,
        xp: updatedXP,
        level: levelInfo.level,
        levelTitle: levelInfo.title,
        exploredCraftIds: newCrafts,
        exploredStateCodes: newStates
      };
    });
  };

  const markMasterclassCompleted = (craftId: string) => {
    setProgress(prev => {
      if (prev.completedStepMasterclasses.includes(craftId)) return prev;

      triggerConfetti();
      const updatedXP = prev.xp + 80;
      const levelInfo = calculateLevel(updatedXP);

      setNotification({
        title: '🏆 Masterclass Completed!',
        message: 'Mastered step-by-step craft creation process! +80 XP',
        xp: 80
      });

      return {
        ...prev,
        xp: updatedXP,
        level: levelInfo.level,
        levelTitle: levelInfo.title,
        completedStepMasterclasses: [...prev.completedStepMasterclasses, craftId]
      };
    });
  };

  const markQuizCompleted = (quizId: string, isCorrect: boolean) => {
    if (!isCorrect) return;

    setProgress(prev => {
      if (prev.completedQuizIds.includes(quizId)) return prev;

      const updatedXP = prev.xp + 50;
      const levelInfo = calculateLevel(updatedXP);

      setNotification({
        title: '🎯 Quiz Question Correct!',
        message: 'Cultural trivia mastered! +50 XP',
        xp: 50
      });

      return {
        ...prev,
        xp: updatedXP,
        level: levelInfo.level,
        levelTitle: levelInfo.title,
        completedQuizIds: [...prev.completedQuizIds, quizId]
      };
    });
  };

  const unlockBadge = (badgeId: string) => {
    const badge = BADGES_DATA.find(b => b.id === badgeId);
    if (!badge) return;

    setProgress(prev => {
      if (prev.unlockedBadgeIds.includes(badgeId)) return prev;

      triggerConfetti();
      const updatedXP = prev.xp + badge.xpReward;
      const levelInfo = calculateLevel(updatedXP);

      setNotification({
        title: `🎖️ Badge Unlocked: ${badge.title}`,
        message: `${badge.description} (+${badge.xpReward} XP)`,
        xp: badge.xpReward
      });

      return {
        ...prev,
        xp: updatedXP,
        level: levelInfo.level,
        levelTitle: levelInfo.title,
        unlockedBadgeIds: [...prev.unlockedBadgeIds, badgeId]
      };
    });

    setBadges(prev => prev.map(b => b.id === badgeId ? { ...b, unlocked: true } : b));
  };

  const dismissNotification = () => setNotification(null);

  return {
    progress,
    badges,
    notification,
    addXP,
    markCraftExplored,
    markMasterclassCompleted,
    markQuizCompleted,
    unlockBadge,
    dismissNotification
  };
}
