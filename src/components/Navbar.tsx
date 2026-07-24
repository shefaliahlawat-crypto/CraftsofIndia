import React from 'react';
import { Flame, Compass, Wrench, Award, MessageSquare, Bot, User, Sparkles } from 'lucide-react';
import { calculateLevel } from '../hooks/useUserProgress';
import { UserProgress } from '../types';

interface NavbarProps {
  activeTab: 'explorer' | 'tools' | 'quiz' | 'forum' | 'kalaguru' | 'profile';
  setActiveTab: (tab: 'explorer' | 'tools' | 'quiz' | 'forum' | 'kalaguru' | 'profile') => void;
  userProgress: UserProgress;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, userProgress }) => {
  const levelInfo = calculateLevel(userProgress.xp);
  const xpPercentage = Math.min(
    100,
    Math.round(
      ((userProgress.xp - levelInfo.currentLevelXp) /
        (levelInfo.nextLevelXp - levelInfo.currentLevelXp)) *
        100
    )
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E6D5C3] text-[#433E37] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('explorer')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#2B3A67] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[#E9B44C]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#2B3A67]">
                  KalaKriti
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider text-white bg-[#CC5A3F] rounded-full">
                  Heritage Explorer
                </span>
              </div>
              <p className="text-xs text-[#8B7E6E] hidden sm:block font-medium">
                Indian Handicrafts, Traditional Tools & State Lore
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F9F6F2] p-1.5 rounded-2xl border border-[#E6D5C3]">
            <button
              onClick={() => setActiveTab('explorer')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'explorer'
                  ? 'bg-[#CC5A3F] text-white shadow-sm font-semibold'
                  : 'text-[#433E37] hover:text-[#2B3A67] hover:bg-[#E6D5C3]/40'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Craft Explorer</span>
            </button>

            <button
              onClick={() => setActiveTab('tools')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'tools'
                  ? 'bg-[#CC5A3F] text-white shadow-sm font-semibold'
                  : 'text-[#433E37] hover:text-[#2B3A67] hover:bg-[#E6D5C3]/40'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Tools & Steps</span>
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'quiz'
                  ? 'bg-[#CC5A3F] text-white shadow-sm font-semibold'
                  : 'text-[#433E37] hover:text-[#2B3A67] hover:bg-[#E6D5C3]/40'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>State Trivia</span>
            </button>

            <button
              onClick={() => setActiveTab('forum')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'forum'
                  ? 'bg-[#CC5A3F] text-white shadow-sm font-semibold'
                  : 'text-[#433E37] hover:text-[#2B3A67] hover:bg-[#E6D5C3]/40'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Artisan Forum</span>
            </button>

            <button
              onClick={() => setActiveTab('kalaguru')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'kalaguru'
                  ? 'bg-[#CC5A3F] text-white shadow-sm font-semibold'
                  : 'text-[#433E37] hover:text-[#2B3A67] hover:bg-[#E6D5C3]/40'
              }`}
            >
              <Bot className="w-4 h-4 text-[#5A7D61]" />
              <span>KalaGuru AI</span>
            </button>
          </nav>

          {/* User Gamification Progress Badge */}
          <div className="flex items-center gap-3">
            {/* Streak Counter */}
            <div className="flex items-center gap-1.5 bg-[#F9F6F2] px-3 py-1.5 rounded-full border border-[#E6D5C3] text-[#CC5A3F] text-xs sm:text-sm font-bold shadow-xs">
              <Flame className="w-4 h-4 text-[#CC5A3F] fill-[#CC5A3F] animate-bounce" />
              <span>{userProgress.streakDays}d Streak</span>
            </div>

            {/* Profile XP Level Button */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all ${
                activeTab === 'profile'
                  ? 'bg-[#2B3A67] text-white border-[#2B3A67] shadow-sm'
                  : 'bg-[#F9F6F2] text-[#433E37] border-[#E6D5C3] hover:bg-[#E6D5C3]/50'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-[#E6D5C3] flex items-center justify-center font-bold text-xs text-[#2B3A67] border border-[#E6D5C3]">
                Lvl {levelInfo.level}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-semibold leading-none text-[#433E37]">
                  {userProgress.xp} XP
                </div>
                <div className="w-16 h-1.5 bg-[#E6D5C3] rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full bg-[#E9B44C] transition-all duration-500"
                    style={{ width: `${xpPercentage}%` }}
                  />
                </div>
              </div>
              <User className="w-4 h-4 text-[#2B3A67]" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden border-t border-[#E6D5C3] bg-[#FDFBF7] px-2 py-2 flex items-center justify-around text-xs">
        <button
          onClick={() => setActiveTab('explorer')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg ${
            activeTab === 'explorer' ? 'text-[#CC5A3F] font-bold' : 'text-[#8B7E6E]'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Explorer</span>
        </button>

        <button
          onClick={() => setActiveTab('tools')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg ${
            activeTab === 'tools' ? 'text-[#CC5A3F] font-bold' : 'text-[#8B7E6E]'
          }`}
        >
          <Wrench className="w-5 h-5" />
          <span>Tools</span>
        </button>

        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg ${
            activeTab === 'quiz' ? 'text-[#CC5A3F] font-bold' : 'text-[#8B7E6E]'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>Trivia</span>
        </button>

        <button
          onClick={() => setActiveTab('forum')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg ${
            activeTab === 'forum' ? 'text-[#CC5A3F] font-bold' : 'text-[#8B7E6E]'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span>Forum</span>
        </button>

        <button
          onClick={() => setActiveTab('kalaguru')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg ${
            activeTab === 'kalaguru' ? 'text-[#CC5A3F] font-bold' : 'text-[#8B7E6E]'
          }`}
        >
          <Bot className="w-5 h-5 text-[#5A7D61]" />
          <span>AI Guru</span>
        </button>
      </div>
    </header>
  );
};
