import React from 'react';
import { MapPin, Sparkles, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { INDIAN_STATES } from '../data/statesData';
import { StateInfo } from '../types';

interface IndiaMapExplorerProps {
  selectedStateCode: string | null;
  onSelectState: (stateCode: string | null) => void;
  exploredStateCodes: string[];
}

export const IndiaMapExplorer: React.FC<IndiaMapExplorerProps> = ({
  selectedStateCode,
  onSelectState,
  exploredStateCodes
}) => {
  return (
    <div className="bg-[#F9F6F2] rounded-3xl p-5 sm:p-8 border border-[#E6D5C3] shadow-xs mb-8 space-y-6">
      
      {/* Map Explorer Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6D5C3]">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CC5A3F]">
            <MapPin className="w-4 h-4 text-[#CC5A3F]" />
            <span>Interactive State Craft Navigator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#2B3A67] mt-1">
            Explore Handicrafts State-by-State
          </h2>
          <p className="text-xs sm:text-sm text-[#8B7E6E] mt-1 font-medium">
            Click any state to view its iconic GI-tagged handicrafts, cultural fun facts, and traditional workshops.
          </p>
        </div>

        {/* Explored Progress Badge */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FDFBF7] border border-[#E6D5C3] text-[#2B3A67] text-xs sm:text-sm font-bold shadow-xs">
          <Sparkles className="w-4 h-4 text-[#CC5A3F]" />
          <span>States Discovered: {exploredStateCodes.length} / 28</span>
        </div>
      </div>

      {/* State Selection Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        
        {/* All States Option */}
        <button
          onClick={() => onSelectState(null)}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            selectedStateCode === null
              ? 'bg-[#CC5A3F] text-white border-[#CC5A3F] font-extrabold shadow-sm scale-105'
              : 'bg-white text-[#433E37] border-[#E6D5C3] hover:bg-[#E6D5C3]/40'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider opacity-90 mb-0.5">
            🇮🇳 India
          </div>
          <div className="text-sm sm:text-base font-serif font-bold">
            All 28 States
          </div>
          <div className="text-[11px] opacity-80 mt-1">
            Show all crafts
          </div>
        </button>

        {/* Individual State Cards */}
        {INDIAN_STATES.map((st: StateInfo) => {
          const isSelected = selectedStateCode === st.code;
          const isExplored = exploredStateCodes.includes(st.code);

          return (
            <button
              key={st.code}
              onClick={() => onSelectState(st.code)}
              className={`relative p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between group ${
                isSelected
                  ? 'bg-[#CC5A3F] text-white border-[#CC5A3F] font-bold shadow-sm scale-105 z-10'
                  : 'bg-white text-[#433E37] border-[#E6D5C3] hover:bg-[#E6D5C3]/30 hover:border-[#CC5A3F]/50'
              }`}
            >
              {/* Explored Check Icon */}
              {isExplored && (
                <CheckCircle2
                  className={`absolute top-2.5 right-2.5 w-4 h-4 ${
                    isSelected ? 'text-white' : 'text-[#5A7D61]'
                  }`}
                />
              )}

              <div>
                <div className={`text-[10px] uppercase font-extrabold tracking-wider mb-0.5 ${
                  isSelected ? 'text-white/90' : 'text-[#8B7E6E]'
                }`}>
                  {st.region} Region
                </div>

                <div className="text-sm font-serif font-bold leading-tight">
                  {st.name}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className={`px-2 py-0.5 rounded-md font-semibold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-[#F9F6F2] text-[#2B3A67] border border-[#E6D5C3]'
                }`}>
                  {st.famousCraftsCount} Crafts
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected State Spotlight Detail Banner */}
      {selectedStateCode && (() => {
        const activeState = INDIAN_STATES.find(s => s.code === selectedStateCode);
        if (!activeState) return null;

        return (
          <div className="p-5 rounded-2xl bg-[#2B3A67] text-white border border-[#2B3A67] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fadeIn">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xl font-serif font-bold text-[#FDFBF7]">
                  {activeState.name}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E9B44C] text-[#2B3A67] text-xs font-bold">
                  Capital: {activeState.capital}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#E6D5C3] leading-relaxed">
                {activeState.description}
              </p>
              <p className="text-xs text-[#E9B44C] italic flex items-center gap-1 pt-1">
                <Sparkles className="w-3.5 h-3.5 text-[#E9B44C] shrink-0" />
                <span>State Fun Fact: "{activeState.culturalFact}"</span>
              </p>
            </div>

            <button
              onClick={() => onSelectState(null)}
              className="shrink-0 px-4 py-2 rounded-xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-xs shadow-xs"
            >
              Reset Filter
            </button>
          </div>
        );
      })()}

    </div>
  );
};
