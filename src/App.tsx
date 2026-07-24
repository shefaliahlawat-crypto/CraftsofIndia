import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CraftCard } from './components/CraftCard';
import { CraftDetailModal } from './components/CraftDetailModal';
import { IndiaMapExplorer } from './components/IndiaMapExplorer';
import { ToolsAndProcessView } from './components/ToolsAndProcessView';
import { QuizSection } from './components/QuizSection';
import { ProgressTrackerView } from './components/ProgressTrackerView';
import { ForumView } from './components/ForumView';
import { KalaGuruChat } from './components/KalaGuruChat';
import { useUserProgress } from './hooks/useUserProgress';
import { CRAFTS_DATA } from './data/craftsData';
import { Craft, Region, CraftCategory } from './types';
import { Sparkles, X, Lightbulb, Compass, Award, MessageSquare } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'explorer' | 'tools' | 'quiz' | 'forum' | 'kalaguru' | 'profile'>('explorer');
  const [selectedCraft, setSelectedCraft] = useState<Craft | null>(null);
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStateCode, setSelectedStateCode] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<Region | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<CraftCategory | 'All'>('All');
  const [forumCraftTag, setForumCraftTag] = useState<string>('');

  // Gamification Progress
  const {
    progress,
    badges,
    notification,
    addXP,
    markCraftExplored,
    markMasterclassCompleted,
    markQuizCompleted,
    dismissNotification
  } = useUserProgress();

  // Filter Crafts
  const filteredCrafts = CRAFTS_DATA.filter((craft) => {
    // State Filter
    if (selectedStateCode && craft.stateCode !== selectedStateCode) return false;
    // Region Filter
    if (selectedRegion !== 'All' && craft.region !== selectedRegion) return false;
    // Category Filter
    if (selectedCategory !== 'All' && craft.category !== selectedCategory) return false;
    // Search Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchesName = craft.name.toLowerCase().includes(q) || craft.hindiName.toLowerCase().includes(q);
      const matchesState = craft.state.toLowerCase().includes(q);
      const matchesSummary = craft.summary.toLowerCase().includes(q);
      const matchesTool = craft.traditionalTools.some(t => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
      if (!matchesName && !matchesState && !matchesSummary && !matchesTool) return false;
    }
    return true;
  });

  const handleOpenCraftDetail = (craft: Craft) => {
    setSelectedCraft(craft);
    markCraftExplored(craft.id, craft.stateCode);
  };

  const handleOpenForumForCraft = (craftTag: string) => {
    setForumCraftTag(craftTag);
    setActiveTab('forum');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#433E37] font-sans selection:bg-[#E9B44C] selection:text-[#433E37] flex flex-col">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProgress={progress}
      />

      {/* Level-Up & Notification Toast */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce max-w-sm">
          <div className="bg-[#2B3A67] text-white p-4 rounded-2xl shadow-2xl border-2 border-[#E9B44C] flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Sparkles className="w-6 h-6 text-[#E9B44C] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-extrabold text-sm">{notification.title}</h4>
                <p className="text-xs font-semibold opacity-90 text-[#E6D5C3]">{notification.message}</p>
              </div>
            </div>
            <button
              onClick={dismissNotification}
              className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* Main Page Content Views */}
      <main className="flex-1 pb-16">
        
        {/* TAB 1: CRAFT EXPLORER & MAP */}
        {activeTab === 'explorer' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-6">
            
            {/* Hero Section */}
            <HeroSection
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedRegion={selectedRegion}
              setSelectedRegion={setSelectedRegion}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              onExploreDailySpotlight={() => {
                const spotlightCraft = CRAFTS_DATA.find(c => c.id === 'bidriware-metalwork') || CRAFTS_DATA[0];
                handleOpenCraftDetail(spotlightCraft);
              }}
            />

            {/* Interactive State Map Selector */}
            <IndiaMapExplorer
              selectedStateCode={selectedStateCode}
              onSelectState={setSelectedStateCode}
              exploredStateCodes={progress.exploredStateCodes}
            />

            {/* Crafts Cards Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6D5C3]">
                <div className="flex items-center gap-2 text-xl font-serif font-bold text-[#2B3A67]">
                  <Compass className="w-5 h-5 text-[#CC5A3F]" />
                  <span>Featured Handicrafts ({filteredCrafts.length})</span>
                </div>

                <div className="text-xs text-[#8B7E6E] font-medium">
                  {selectedStateCode ? `Showing state filter` : 'Showing all 28+ states'}
                </div>
              </div>

              {filteredCrafts.length === 0 ? (
                <div className="p-12 text-center bg-[#F9F6F2] rounded-3xl border border-[#E6D5C3] text-[#433E37] space-y-3">
                  <p className="text-lg font-serif font-bold text-[#2B3A67]">No handicrafts matched your search filters.</p>
                  <p className="text-xs text-[#8B7E6E]">Try clearing your search query or selecting a different region.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedStateCode(null);
                      setSelectedRegion('All');
                      setSelectedCategory('All');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#CC5A3F] text-white font-bold text-xs hover:bg-[#b84f36] transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCrafts.map((craft) => (
                    <CraftCard
                      key={craft.id}
                      craft={craft}
                      isExplored={progress.exploredCraftIds.includes(craft.id)}
                      onSelect={handleOpenCraftDetail}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: TRADITIONAL TOOLS & STEP-BY-STEP PROCESS */}
        {activeTab === 'tools' && (
          <ToolsAndProcessView
            onSelectCraft={handleOpenCraftDetail}
            onCompleteMasterclass={markMasterclassCompleted}
            completedStepMasterclasses={progress.completedStepMasterclasses}
          />
        )}

        {/* TAB 3: TRIVIA QUIZ */}
        {activeTab === 'quiz' && (
          <QuizSection
            onQuizCompleted={markQuizCompleted}
            completedQuizIds={progress.completedQuizIds}
            userXp={progress.xp}
          />
        )}

        {/* TAB 4: ARTISAN COMMUNITY FORUM */}
        {activeTab === 'forum' && (
          <ForumView
            onAddXp={addXP}
            defaultCraftTag={forumCraftTag}
          />
        )}

        {/* TAB 5: KALAGURU AI ASSISTANT */}
        {activeTab === 'kalaguru' && (
          <KalaGuruChat />
        )}

        {/* TAB 6: PROGRESS PROFILE & BADGES */}
        {activeTab === 'profile' && (
          <ProgressTrackerView
            userProgress={progress}
            badges={badges}
          />
        )}

      </main>

      {/* Craft Full Detail Modal */}
      <CraftDetailModal
        craft={selectedCraft}
        onClose={() => setSelectedCraft(null)}
        isExplored={selectedCraft ? progress.exploredCraftIds.includes(selectedCraft.id) : false}
        isMasterclassCompleted={selectedCraft ? progress.completedStepMasterclasses.includes(selectedCraft.id) : false}
        onCompleteMasterclass={markMasterclassCompleted}
        onOpenForumForCraft={handleOpenForumForCraft}
      />

      {/* Footer */}
      <footer className="bg-[#F9F6F2] border-t border-[#E6D5C3] py-8 text-[#8B7E6E] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-2 font-serif font-bold text-[#2B3A67] text-base">
            <Sparkles className="w-4 h-4 text-[#CC5A3F]" />
            <span>KalaKriti • CraftLore India</span>
          </div>
          <p>
            Dedicated to traditional artisans, GI-tagged crafts, tools, and cultural custodians across India's 28 states.
          </p>
        </div>
      </footer>

    </div>
  );
}
