import React from 'react';
import { MapPin, Award, Wrench, Layers, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Craft } from '../types';

interface CraftCardProps {
  craft: Craft;
  isExplored: boolean;
  onSelect: (craft: Craft) => void;
}

export const CraftCard: React.FC<CraftCardProps> = ({ craft, isExplored, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(craft)}
      className="group bg-white rounded-2xl overflow-hidden border border-[#E6D5C3] shadow-xs hover:shadow-md hover:border-[#CC5A3F] transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1"
    >
      
      {/* Hero Image Container */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-[#E6D5C3]">
        <img
          src={craft.heroImage}
          alt={craft.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#433E37]/60 via-transparent to-transparent" />

        {/* State Tag Pill */}
        <div className="absolute top-3 left-3 bg-[#FDFBF7]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#E6D5C3] flex items-center gap-1.5 text-xs font-bold text-[#2B3A67] shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-[#CC5A3F]" />
          <span>{craft.state}</span>
        </div>

        {/* GI Tag Pill */}
        <div className="absolute top-3 right-3 bg-[#FDFBF7]/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#5A7D61]/40 flex items-center gap-1 text-[11px] font-bold text-[#5A7D61] shadow-xs">
          <Award className="w-3.5 h-3.5 text-[#5A7D61]" />
          <span>{craft.giTag}</span>
        </div>

        {/* Explored Badge */}
        {isExplored && (
          <div className="absolute bottom-3 right-3 bg-[#E9B44C] text-[#2B3A67] px-2.5 py-1 rounded-full text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Explored</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="text-xl font-serif font-bold text-[#2B3A67] group-hover:text-[#CC5A3F] transition-colors">
              {craft.name}
            </h3>
            <span className="text-xs text-[#8B7E6E] font-medium tracking-wide">
              {craft.hindiName}
            </span>
          </div>

          <p className="text-xs text-[#8B7E6E] mb-3 line-clamp-2 leading-relaxed font-medium">
            {craft.summary}
          </p>

          {/* Fun Fact Snippet */}
          <div className="p-3 rounded-xl bg-[#F9F6F2] border border-[#E6D5C3] text-xs text-[#433E37] mb-4 font-light">
            <div className="flex items-center gap-1 text-[10px] font-bold text-[#CC5A3F] uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-[#CC5A3F]" />
              <span>Fun Fact</span>
            </div>
            <p className="italic line-clamp-2">
              "{craft.funFacts[0]}"
            </p>
          </div>
        </div>

        {/* Footer Meta Stats & Explore CTA */}
        <div>
          <div className="flex items-center justify-between text-xs text-[#8B7E6E] pt-3 border-t border-[#E6D5C3] mb-4 font-medium">
            <div className="flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-[#CC5A3F]" />
              <span>{craft.traditionalTools.length} Traditional Tools</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#5A7D61]" />
              <span>{craft.creationSteps.length} Step Masterclass</span>
            </div>
          </div>

          <button 
            onClick={() => onSelect(craft)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-xs sm:text-sm transition-all shadow-xs group-hover:shadow-sm"
          >
            <span>Explore Tools & Process</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};
