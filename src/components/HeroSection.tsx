import React from 'react';
import { Search, MapPin, Sparkles, Filter, Lightbulb, Compass, ChevronRight } from 'lucide-react';
import { Region, CraftCategory } from '../types';

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedRegion: Region | 'All';
  setSelectedRegion: (region: Region | 'All') => void;
  selectedCategory: CraftCategory | 'All';
  setSelectedCategory: (category: CraftCategory | 'All') => void;
  onExploreDailySpotlight: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  setSearchQuery,
  selectedRegion,
  setSelectedRegion,
  selectedCategory,
  setSelectedCategory,
  onExploreDailySpotlight
}) => {
  const REGIONS: (Region | 'All')[] = ['All', 'North', 'South', 'East', 'West', 'Central', 'North-East'];
  const CATEGORIES: (CraftCategory | 'All')[] = [
    'All',
    'Textile & Embroidery',
    'Traditional Painting',
    'Metalwork & Inlay',
    'Pottery & Ceramics',
    'Woodcraft & Carving'
  ];

  return (
    <div className="relative overflow-hidden bg-[#2B3A67] text-white rounded-3xl my-4 sm:my-6 shadow-md border border-[#2B3A67]">
      
      {/* Background Image Banner */}
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay scale-105 transition-transform duration-1000">
        <img
          src="/src/assets/images/india_crafts_hero_1784873555145.jpg"
          alt="Indian Handicrafts Collage"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B3A67] via-[#2B3A67]/80 to-transparent" />
      </div>

      <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B44C]/20 border border-[#E9B44C]/40 text-[#E9B44C] text-xs sm:text-sm font-medium mb-4 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-[#E9B44C] animate-pulse" />
          <span>Discover 28+ States of Craft Heritage & Traditional Masterclasses</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-[#FDFBF7] leading-tight mb-4">
          Unveil India’s <span className="text-[#E9B44C]">Timeless Crafts</span> & Master Tools
        </h1>

        <p className="text-base sm:text-lg text-[#E6D5C3] max-w-2xl font-light mb-8 leading-relaxed">
          Explore authentic handicrafts mapped state-by-state, inspect traditional tools, learn step-by-step masterclasses, unlock heritage badges, and connect with master artisans.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-2xl mb-6 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B7E6E] group-focus-within:text-[#CC5A3F] transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by state (e.g., Rajasthan, Kashmir), craft (e.g., Bidriware), or tool (e.g., Charkha)..."
            className="w-full pl-12 pr-4 py-3.5 sm:py-4 rounded-2xl bg-[#FDFBF7] border border-[#E6D5C3] text-[#433E37] placeholder-[#8B7E6E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#CC5A3F] focus:border-transparent text-sm sm:text-base transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#2B3A67] hover:text-[#CC5A3F] bg-[#E6D5C3] px-2.5 py-1 rounded-md font-bold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Region Filters */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#E9B44C] font-semibold uppercase tracking-wider">
            <Compass className="w-4 h-4 text-[#E9B44C]" />
            <span>Filter by Region:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedRegion === region
                    ? 'bg-[#CC5A3F] text-white font-bold shadow-sm scale-105'
                    : 'bg-[#FDFBF7]/20 text-[#FDFBF7] border border-white/20 hover:bg-white/30'
                }`}
              >
                {region === 'All' ? '🇮🇳 All Regions' : region}
              </button>
            ))}
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 pt-2 text-xs sm:text-sm text-[#E9B44C] font-semibold uppercase tracking-wider">
            <Filter className="w-4 h-4 text-[#E9B44C]" />
            <span>Craft Category:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-[#E9B44C] text-[#2B3A67] font-bold shadow-xs'
                    : 'bg-[#FDFBF7]/15 text-[#E6D5C3] border border-white/10 hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Daily Fun Fact Spotlight Box */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#F9F6F2] text-[#433E37] border border-[#E6D5C3] shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#E6D5C3] text-[#CC5A3F] shrink-0">
              <Lightbulb className="w-5 h-5 text-[#CC5A3F] animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2B3A67]">
                <span>Daily Cultural Fun Fact</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#CC5A3F]" />
                <span className="text-[#8B7E6E] font-medium">Karnataka • Bidriware</span>
              </div>
              <p className="text-xs sm:text-sm text-[#433E37] font-medium mt-1">
                "Bidriware metal inlay gets its jet-black finish when dipped in soil collected exclusively from inside the 15th-century Bidar Fort!"
              </p>
            </div>
          </div>

          <button
            onClick={onExploreDailySpotlight}
            className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#CC5A3F] text-white font-bold text-xs sm:text-sm hover:bg-[#b84f36] transition-all shadow-xs group"
          >
            <span>Explore Craft</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};
