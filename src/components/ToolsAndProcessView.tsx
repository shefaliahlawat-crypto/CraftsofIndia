import React, { useState } from 'react';
import { Wrench, Layers, MapPin, Sparkles, Clock, Lightbulb, CheckCircle2 } from 'lucide-react';
import { CRAFTS_DATA } from '../data/craftsData';
import { Craft } from '../types';

interface ToolsAndProcessViewProps {
  onSelectCraft: (craft: Craft) => void;
  onCompleteMasterclass: (craftId: string) => void;
  completedStepMasterclasses: string[];
}

export const ToolsAndProcessView: React.FC<ToolsAndProcessViewProps> = ({
  onSelectCraft,
  onCompleteMasterclass,
  completedStepMasterclasses
}) => {
  const [selectedCraftId, setSelectedCraftId] = useState<string>(CRAFTS_DATA[0].id);
  const [viewMode, setViewMode] = useState<'tools' | 'steps'>('tools');

  const selectedCraft = CRAFTS_DATA.find(c => c.id === selectedCraftId) || CRAFTS_DATA[0];
  const isMasterclassDone = completedStepMasterclasses.includes(selectedCraft.id);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-[#2B3A67] text-white rounded-3xl p-6 sm:p-8 border border-[#2B3A67] shadow-sm">
        <div className="absolute inset-0 z-0 opacity-15">
          <img
            src="/src/assets/images/artisan_tools_craft_1784873567563.jpg"
            alt="Artisan Tools Workbench"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9B44C]/20 text-[#E9B44C] text-xs font-bold border border-[#E9B44C]/40">
            <Wrench className="w-4 h-4 text-[#E9B44C]" />
            <span>Traditional Tools & Masterclass Creation Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#FDFBF7]">
            Artisanal Tools & Step-by-Step Creation Processes
          </h1>
          <p className="text-xs sm:text-sm text-[#E6D5C3] max-w-2xl font-light">
            Examine authentic tools passed down through generations and follow step-by-step masterclasses for India’s finest crafts.
          </p>
        </div>
      </div>

      {/* Craft Selection Tabs */}
      <div className="bg-[#F9F6F2] p-3 rounded-2xl border border-[#E6D5C3]">
        <div className="text-xs font-bold text-[#2B3A67] uppercase tracking-wider mb-2 px-2">
          Select Featured Craft to Inspect Tools & Steps:
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {CRAFTS_DATA.map((craft) => (
            <button
              key={craft.id}
              onClick={() => setSelectedCraftId(craft.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCraftId === craft.id
                  ? 'bg-[#CC5A3F] text-white shadow-xs scale-105'
                  : 'bg-white text-[#433E37] border border-[#E6D5C3] hover:bg-[#E6D5C3]/40'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-[#CC5A3F]" />
              <span>{craft.name}</span>
              <span className="text-[10px] opacity-80">({craft.stateCode})</span>
            </button>
          ))}
        </div>
      </div>

      {/* View Mode Switcher */}
      <div className="flex items-center justify-between flex-wrap gap-4 bg-[#F9F6F2] p-3 rounded-2xl border border-[#E6D5C3]">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('tools')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              viewMode === 'tools'
                ? 'bg-[#CC5A3F] text-white shadow-xs'
                : 'bg-white text-[#433E37] border border-[#E6D5C3] hover:bg-[#E6D5C3]/40'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Traditional Tools Showcase ({selectedCraft.traditionalTools.length})</span>
          </button>

          <button
            onClick={() => setViewMode('steps')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              viewMode === 'steps'
                ? 'bg-[#CC5A3F] text-white shadow-xs'
                : 'bg-white text-[#433E37] border border-[#E6D5C3] hover:bg-[#E6D5C3]/40'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Step-by-Step Creation ({selectedCraft.creationSteps.length} Steps)</span>
          </button>
        </div>

        <button
          onClick={() => onSelectCraft(selectedCraft)}
          className="px-4 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1a2545] text-white font-bold text-xs border border-[#2B3A67] transition-all flex items-center gap-1.5 shadow-xs"
        >
          <Sparkles className="w-4 h-4 text-[#E9B44C]" />
          <span>Full Craft Overview</span>
        </button>
      </div>

      {/* MODE 1: TRADITIONAL TOOLS GALLERY */}
      {viewMode === 'tools' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-4 rounded-2xl bg-[#F9F6F2] border border-[#E6D5C3] flex items-center justify-between">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#2B3A67]">
                Tools of {selectedCraft.name} ({selectedCraft.state})
              </h3>
              <p className="text-xs text-[#8B7E6E] mt-0.5 font-medium">
                Authentic handcrafted tools used by master artisans in {selectedCraft.artisanHub}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedCraft.traditionalTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E6D5C3] shadow-xs flex flex-col justify-between group hover:border-[#CC5A3F] transition-all"
              >
                <div className="relative h-52 overflow-hidden bg-[#E6D5C3]">
                  <img
                    src={tool.imageUrl}
                    alt={tool.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#433E37]/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#E6D5C3] text-xs font-bold text-[#2B3A67]">
                    {tool.name}
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    {tool.hindiName && (
                      <div className="text-xs font-bold text-[#CC5A3F] mb-1">
                        Hindi / Native Name: {tool.hindiName}
                      </div>
                    )}
                    <p className="text-xs sm:text-sm text-[#433E37] leading-relaxed mb-4">
                      {tool.description}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs border-t border-[#E6D5C3] pt-3 bg-[#F9F6F2] p-3 rounded-xl">
                    <div className="flex items-start gap-1.5 text-[#2B3A67]">
                      <strong className="text-[#2B3A67] shrink-0">Materials Used:</strong>
                      <span className="text-[#8B7E6E]">{tool.materialUsed}</span>
                    </div>
                    <div className="flex items-start gap-1.5 text-[#CC5A3F]">
                      <strong className="text-[#CC5A3F] shrink-0">Craft Function:</strong>
                      <span className="text-[#8B7E6E]">{tool.usage}</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODE 2: STEP-BY-STEP CREATION MASTERCLASS */}
      {viewMode === 'steps' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-5 rounded-2xl bg-[#F9F6F2] border border-[#E6D5C3] flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#2B3A67]">
                Masterclass: How {selectedCraft.name} is Created
              </h3>
              <p className="text-xs text-[#8B7E6E] mt-0.5 font-medium">
                Complete all creation steps to earn +80 XP and unlock masterclass badges!
              </p>
            </div>

            {!isMasterclassDone ? (
              <button
                onClick={() => onCompleteMasterclass(selectedCraft.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#CC5A3F] text-white font-bold text-xs sm:text-sm hover:bg-[#b84f36] shadow-xs transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Masterclass Completed (+80 XP)</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5A7D61] text-white text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Masterclass Completed! (+80 XP)</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {selectedCraft.creationSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-white rounded-2xl border border-[#E6D5C3] p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6D5C3] pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full leaf-accent text-white font-black text-sm flex items-center justify-center shadow-xs">
                      #{step.stepNumber}
                    </div>
                    <h4 className="text-lg font-serif font-bold text-[#2B3A67]">
                      Step {step.stepNumber}: {step.title}
                    </h4>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#F9F6F2] border border-[#E6D5C3] text-[#CC5A3F] text-xs font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#CC5A3F]" />
                    <span>Duration: {step.duration}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-[#E6D5C3] border border-[#E6D5C3]">
                    <img
                      src={step.imageUrl}
                      alt={step.title}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-3">
                    <p className="text-xs sm:text-sm text-[#433E37] leading-relaxed">
                      {step.description}
                    </p>

                    <div className="p-3.5 rounded-xl bg-[#F9F6F2] border border-[#E6D5C3] text-xs text-[#433E37]">
                      <strong className="text-[#CC5A3F] font-bold flex items-center gap-1 mb-1">
                        <Lightbulb className="w-3.5 h-3.5 text-[#CC5A3F]" />
                        <span>Artisan Pro Tip:</span>
                      </strong>
                      <span className="italic">{step.artisanTip}</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
