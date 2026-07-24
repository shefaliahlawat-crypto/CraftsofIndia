import React from 'react';
import { Award, Flame, Compass, Layers, CheckCircle2, Trophy, Crown, Sparkles, User, Lock } from 'lucide-react';
import { calculateLevel } from '../hooks/useUserProgress';
import { UserProgress, Badge } from '../types';
import { INDIAN_STATES } from '../data/statesData';

interface ProgressTrackerViewProps {
  userProgress: UserProgress;
  badges: Badge[];
}

export const ProgressTrackerView: React.FC<ProgressTrackerViewProps> = ({ userProgress, badges }) => {
  const levelInfo = calculateLevel(userProgress.xp);
  const xpPercentage = Math.min(
    100,
    Math.round(
      ((userProgress.xp - levelInfo.currentLevelXp) /
        (levelInfo.nextLevelXp - levelInfo.currentLevelXp)) *
        100
    )
  );

  const statesExploredCount = userProgress.exploredStateCodes.length;
  const statePercentage = Math.round((statesExploredCount / 28) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      
      {/* Profile Banner */}
      <div className="relative overflow-hidden bg-[#2B3A67] text-white rounded-3xl p-6 sm:p-10 border border-[#2B3A67] shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#CC5A3F] p-1 shadow-md">
                <div className="w-full h-full bg-[#2B3A67] rounded-[14px] flex items-center justify-center">
                  <User className="w-10 h-10 text-[#E9B44C]" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#E9B44C] text-[#2B3A67] px-2 py-0.5 rounded-full font-black text-xs shadow-xs">
                Lvl {levelInfo.level}
              </div>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#E9B44C]/20 text-[#E9B44C] text-xs font-bold border border-[#E9B44C]/40">
                <Crown className="w-3.5 h-3.5 text-[#E9B44C]" />
                <span>{levelInfo.title}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#FDFBF7]">
                Heritage Explorer Profile
              </h1>
              <p className="text-xs sm:text-sm text-[#E6D5C3]">
                Tracking your voyage across India’s traditional handicraft legacies
              </p>
            </div>
          </div>

          {/* XP & Level Stats Block */}
          <div className="w-full md:w-72 bg-white/10 p-5 rounded-2xl border border-white/20 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-[#E9B44C]">
              <span>Total XP: {userProgress.xp}</span>
              <span>Next Lvl: {levelInfo.nextLevelXp} XP</span>
            </div>

            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden p-0.5 border border-white/30">
              <div
                className="h-full bg-[#E9B44C] rounded-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-[#E6D5C3] pt-1">
              <div className="flex items-center gap-1">
                <Flame className="w-4 h-4 text-[#CC5A3F] fill-[#CC5A3F]" />
                <span className="font-bold text-[#FDFBF7]">{userProgress.streakDays} Day Streak</span>
              </div>
              <span>{xpPercentage}% to Lvl {levelInfo.level + 1}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Exploration Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Stat Box 1: States Unlocked */}
        <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E6D5C3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#CC5A3F]">States Unlocked</span>
            <Compass className="w-5 h-5 text-[#CC5A3F]" />
          </div>
          <div className="text-3xl font-serif font-extrabold text-[#2B3A67]">
            {statesExploredCount} <span className="text-base text-[#8B7E6E] font-normal">/ 28 States</span>
          </div>
          <div className="w-full h-2 bg-[#E6D5C3] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#CC5A3F] transition-all duration-500"
              style={{ width: `${statePercentage}%` }}
            />
          </div>
          <p className="text-xs text-[#8B7E6E]">
            {statePercentage}% of India’s state handicraft traditions explored!
          </p>
        </div>

        {/* Stat Box 2: Masterclasses Completed */}
        <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E6D5C3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#CC5A3F]">Masterclasses</span>
            <Layers className="w-5 h-5 text-[#2B3A67]" />
          </div>
          <div className="text-3xl font-serif font-extrabold text-[#2B3A67]">
            {userProgress.completedStepMasterclasses.length} <span className="text-base text-[#8B7E6E] font-normal">Completed</span>
          </div>
          <div className="text-xs text-[#8B7E6E] flex items-center gap-1 pt-2">
            <CheckCircle2 className="w-4 h-4 text-[#5A7D61]" />
            <span>Step-by-step masterclasses mastered</span>
          </div>
        </div>

        {/* Stat Box 3: Quizzes Completed */}
        <div className="bg-[#FDFBF7] p-6 rounded-3xl border border-[#E6D5C3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#CC5A3F]">Trivia Score</span>
            <Trophy className="w-5 h-5 text-[#E9B44C]" />
          </div>
          <div className="text-3xl font-serif font-extrabold text-[#2B3A67]">
            {userProgress.completedQuizIds.length} <span className="text-base text-[#8B7E6E] font-normal">Questions Mastered</span>
          </div>
          <div className="text-xs text-[#8B7E6E] flex items-center gap-1 pt-2">
            <Sparkles className="w-4 h-4 text-[#CC5A3F]" />
            <span>Earned +50 XP per correct trivia answer</span>
          </div>
        </div>

      </div>

      {/* Unlocked Badges Showcase */}
      <div className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 border border-[#E6D5C3] shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E6D5C3]">
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#2B3A67] flex items-center gap-2">
              <Award className="w-6 h-6 text-[#CC5A3F]" />
              <span>Heritage Badges & Achievements</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8B7E6E] mt-0.5">
              Unlock badges by exploring state crafts, completing masterclasses, and posting in forums.
            </p>
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-[#F9F6F2] border border-[#E6D5C3] text-[#2B3A67] text-xs font-bold">
            {badges.filter(b => b.unlocked).length} / {badges.length} Badges Unlocked
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                badge.unlocked
                  ? 'bg-white border-[#5A7D61] shadow-xs'
                  : 'bg-[#F9F6F2] border-[#E6D5C3] opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-xs ${
                    badge.unlocked ? 'bg-[#5A7D61] text-white' : 'bg-[#E6D5C3] text-[#8B7E6E]'
                  }`}>
                    {badge.unlocked ? <Trophy className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                  </div>

                  <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-[#E6D5C3] text-[#2B3A67]">
                    +{badge.xpReward} XP
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base text-[#2B3A67] mb-1">
                  {badge.title}
                </h3>
                <p className="text-xs text-[#8B7E6E] leading-relaxed mb-4">
                  {badge.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E6D5C3] text-[11px] font-semibold flex items-center justify-between">
                <span className="text-[#CC5A3F]">{badge.category}</span>
                {badge.unlocked ? (
                  <span className="text-[#5A7D61] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                  </span>
                ) : (
                  <span className="text-[#8B7E6E]">Locked</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
