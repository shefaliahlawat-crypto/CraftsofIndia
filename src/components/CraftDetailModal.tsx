import React, { useState } from 'react';
import { X, MapPin, Award, Wrench, Layers, Lightbulb, BookOpen, CheckCircle2, Clock, Sparkles, MessageSquare, ExternalLink } from 'lucide-react';
import { Craft } from '../types';

interface CraftDetailModalProps {
  craft: Craft | null;
  onClose: () => void;
  isExplored: boolean;
  isMasterclassCompleted: boolean;
  onCompleteMasterclass: (craftId: string) => void;
  onOpenForumForCraft: (craftTag: string) => void;
}

export const CraftDetailModal: React.FC<CraftDetailModalProps> = ({
  craft,
  onClose,
  isExplored,
  isMasterclassCompleted,
  onCompleteMasterclass,
  onOpenForumForCraft
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'tools' | 'steps' | 'forum'>('overview');

  if (!craft) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FDFBF7] text-[#433E37] rounded-3xl border border-[#E6D5C3] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header Banner */}
        <div className="relative h-48 sm:h-64 shrink-0 overflow-hidden bg-[#E6D5C3]">
          <img
            src={craft.heroImage}
            alt={craft.name}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7]/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#FDFBF7]/90 text-[#433E37] hover:bg-[#CC5A3F] hover:text-white border border-[#E6D5C3] transition-all shadow-md"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Banner Overlays */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-3 py-1 rounded-full bg-[#CC5A3F] text-white text-xs font-bold flex items-center gap-1 shadow-xs">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{craft.state}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-[#5A7D61] text-white text-xs font-bold flex items-center gap-1 shadow-xs">
                  <Award className="w-3.5 h-3.5 text-white" />
                  <span>{craft.giTag}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#E9B44C] text-[#2B3A67] text-xs font-semibold">
                  {craft.category}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#2B3A67] tracking-tight">
                {craft.name} <span className="text-[#8B7E6E] font-normal text-lg sm:text-2xl">({craft.hindiName})</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#433E37] flex items-center gap-1 mt-1 font-medium">
                <span>Primary Artisan Hub:</span>
                <strong className="text-[#2B3A67]">{craft.artisanHub}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-1 sm:gap-2 px-4 py-3 bg-[#F9F6F2] border-b border-[#E6D5C3] overflow-x-auto text-xs sm:text-sm font-medium shrink-0">
          <button
            onClick={() => setActiveSubTab('overview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeSubTab === 'overview'
                ? 'bg-[#CC5A3F] text-white font-bold shadow-xs'
                : 'text-[#433E37] hover:bg-[#E6D5C3]/40'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Heritage & Fun Facts</span>
          </button>

          <button
            onClick={() => setActiveSubTab('tools')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeSubTab === 'tools'
                ? 'bg-[#CC5A3F] text-white font-bold shadow-xs'
                : 'text-[#433E37] hover:bg-[#E6D5C3]/40'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Traditional Tools ({craft.traditionalTools.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('steps')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeSubTab === 'steps'
                ? 'bg-[#CC5A3F] text-white font-bold shadow-xs'
                : 'text-[#433E37] hover:bg-[#E6D5C3]/40'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Creation Process ({craft.creationSteps.length} Steps)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('forum')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeSubTab === 'forum'
                ? 'bg-[#CC5A3F] text-white font-bold shadow-xs'
                : 'text-[#433E37] hover:bg-[#E6D5C3]/40'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Artisan Forum</span>
          </button>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: OVERVIEW & FUN FACTS */}
          {activeSubTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Summary & Detailed Description */}
              <div className="p-5 rounded-2xl bg-white border border-[#E6D5C3] space-y-3 shadow-xs">
                <h3 className="text-lg font-serif font-bold text-[#2B3A67] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#CC5A3F]" />
                  <span>About {craft.name}</span>
                </h3>
                <p className="text-sm sm:text-base text-[#433E37] leading-relaxed">
                  {craft.description}
                </p>
              </div>

              {/* History & Royal Patronage */}
              <div className="p-5 rounded-2xl bg-[#F9F6F2] border border-[#E6D5C3] space-y-2">
                <h4 className="text-base font-serif font-bold text-[#2B3A67]">
                  📜 Historical Roots & Origins
                </h4>
                <p className="text-sm text-[#433E37] leading-relaxed italic">
                  "{craft.history}"
                </p>
              </div>

              {/* Verified Fun Facts Grid */}
              <div className="space-y-3">
                <h3 className="text-lg font-serif font-bold text-[#2B3A67] flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#CC5A3F] animate-bounce" />
                  <span>Verified Cultural Fun Facts</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {craft.funFacts.map((fact, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-[#E6D5C3] flex items-start gap-3 shadow-xs"
                    >
                      <div className="w-7 h-7 rounded-lg bg-[#E6D5C3] text-[#2B3A67] flex items-center justify-center shrink-0 font-bold text-xs border border-[#E6D5C3]">
                        #{idx + 1}
                      </div>
                      <p className="text-xs sm:text-sm text-[#433E37] leading-relaxed">
                        {fact}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: TRADITIONAL TOOLS SHOWCASE */}
          {activeSubTab === 'tools' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6D5C3]">
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#2B3A67] flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-[#CC5A3F]" />
                    <span>Traditional Artisanal Tools of {craft.name}</span>
                  </h3>
                  <p className="text-xs text-[#8B7E6E]">
                    Handmade tools passed down across generations of craftsmen
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {craft.traditionalTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="bg-white rounded-2xl overflow-hidden border border-[#E6D5C3] shadow-xs flex flex-col justify-between"
                  >
                    <div className="relative h-44 overflow-hidden bg-[#E6D5C3]">
                      <img
                        src={tool.imageUrl}
                        alt={tool.name}
                        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#433E37]/50 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#E6D5C3] text-xs font-bold text-[#2B3A67]">
                        {tool.name}
                      </div>
                    </div>

                    <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                      <div>
                        {tool.hindiName && (
                          <div className="text-xs font-semibold text-[#CC5A3F] mb-1">
                            Hindi / Local Name: {tool.hindiName}
                          </div>
                        )}
                        <p className="text-xs sm:text-sm text-[#433E37] leading-relaxed mb-3">
                          {tool.description}
                        </p>
                      </div>

                      <div className="space-y-2 text-xs border-t border-[#E6D5C3] pt-3">
                        <div className="flex items-start gap-1.5 text-[#2B3A67]">
                          <strong className="text-[#2B3A67] shrink-0">Materials Used:</strong>
                          <span className="text-[#8B7E6E]">{tool.materialUsed}</span>
                        </div>
                        <div className="flex items-start gap-1.5 text-[#CC5A3F]">
                          <strong className="text-[#CC5A3F] shrink-0">Craft Usage:</strong>
                          <span className="text-[#8B7E6E]">{tool.usage}</span>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STEP-BY-STEP CREATION PROCESS */}
          {activeSubTab === 'steps' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E6D5C3]">
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#2B3A67] flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#5A7D61]" />
                    <span>Step-by-Step Masterclass Timeline</span>
                  </h3>
                  <p className="text-xs text-[#8B7E6E]">
                    Follow the complete traditional creation process from raw material to finished masterpiece
                  </p>
                </div>

                {!isMasterclassCompleted ? (
                  <button
                    onClick={() => onCompleteMasterclass(craft.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#CC5A3F] text-white font-bold text-xs sm:text-sm hover:bg-[#b84f36] shadow-xs transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete Masterclass (+80 XP)</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#5A7D61] text-white text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>Masterclass Completed! (+80 XP Earned)</span>
                  </div>
                )}
              </div>

              {/* Steps Vertical Timeline */}
              <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E6D5C3]">
                {craft.creationSteps.map((step) => (
                  <div key={step.stepNumber} className="relative group">
                    
                    {/* Timeline Node Badge */}
                    <div className="absolute -left-6 sm:-left-8 top-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5A7D61] text-white font-black text-xs flex items-center justify-center border-2 border-[#FDFBF7] shadow-xs">
                      {step.stepNumber}
                    </div>

                    <div className="bg-white rounded-2xl border border-[#E6D5C3] p-4 sm:p-5 shadow-xs space-y-3">
                      
                      {/* Step Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base sm:text-lg font-serif font-bold text-[#2B3A67]">
                          Step {step.stepNumber}: {step.title}
                        </h4>
                        <span className="px-2.5 py-1 rounded-full bg-[#F9F6F2] border border-[#E6D5C3] text-[#CC5A3F] text-xs font-semibold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#CC5A3F]" />
                          <span>{step.duration}</span>
                        </span>
                      </div>

                      {/* Step Image & Description Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="relative h-32 sm:h-full rounded-xl overflow-hidden bg-[#E6D5C3] border border-[#E6D5C3]">
                          <img
                            src={step.imageUrl}
                            alt={step.title}
                            className="w-full h-full object-cover object-center"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-3">
                          <p className="text-xs sm:text-sm text-[#433E37] leading-relaxed">
                            {step.description}
                          </p>

                          {/* Artisan Pro Tip */}
                          <div className="p-3 rounded-xl bg-[#F9F6F2] border border-[#E6D5C3] text-xs text-[#433E37]">
                            <strong className="text-[#CC5A3F] font-bold block mb-0.5">
                              💡 Artisan Pro Tip:
                            </strong>
                            <span>{step.artisanTip}</span>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ARTISAN FORUM QUICK ACCESS */}
          {activeSubTab === 'forum' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-white border border-[#E6D5C3] text-center space-y-4 shadow-xs">
                <MessageSquare className="w-12 h-12 text-[#CC5A3F] mx-auto" />
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#2B3A67]">
                    Artisan & Enthusiast Discussion Forum
                  </h3>
                  <p className="text-sm text-[#8B7E6E] max-w-lg mx-auto mt-1">
                    Connect directly with master craftsmen, ask questions about raw material sourcing, technique preservation, or GI tagging for {craft.name}.
                  </p>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onOpenForumForCraft(craft.name);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-sm shadow-xs transition-all"
                >
                  <span>Open Forum for #{craft.name}</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F9F6F2] border-t border-[#E6D5C3] flex items-center justify-between text-xs text-[#8B7E6E]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5A7D61] animate-ping" />
            <span>Authenticated Heritage Craft • {craft.state}</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#E6D5C3] hover:bg-[#CC5A3F] hover:text-white text-[#2B3A67] font-bold text-xs transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
