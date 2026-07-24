import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, Sparkles, Lightbulb, RefreshCw, Trophy, Flame } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { QuizQuestion } from '../types';

interface QuizSectionProps {
  onQuizCompleted: (quizId: string, isCorrect: boolean) => void;
  completedQuizIds: string[];
  userXp: number;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  onQuizCompleted,
  completedQuizIds,
  userXp
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);

  const currentQ: QuizQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAlreadyCompleted = completedQuizIds.includes(currentQ.id);

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitted) return;
    setIsSubmitted(true);

    const isCorrect = selectedOption === currentQ.correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
      onQuizCompleted(currentQ.id, true);
    } else {
      onQuizCompleted(currentQ.id, false);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    }
  };

  const handleResetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Quiz Header Banner */}
      <div className="bg-[#2B3A67] text-white rounded-3xl p-6 sm:p-8 border border-[#2B3A67] shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9B44C]/20 text-[#E9B44C] text-xs font-bold border border-[#E9B44C]/40">
              <Award className="w-4 h-4 text-[#E9B44C]" />
              <span>State Heritage Trivia & Gamified Quiz</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#FDFBF7] mt-2">
              Test Your Indian Crafts Mastery
            </h1>
            <p className="text-xs sm:text-sm text-[#E6D5C3] mt-1 font-light">
              Earn +50 XP for every correct answer and unlock the "Heritage Scholar" badge!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/20 text-[#FDFBF7] text-xs sm:text-sm font-bold shadow-xs">
              Score: {score} / {QUIZ_QUESTIONS.length}
            </div>
            <div className="px-3 py-2 rounded-2xl bg-[#CC5A3F] border border-[#CC5A3F] text-white text-xs font-bold flex items-center gap-1 shadow-xs">
              <Flame className="w-4 h-4 text-white fill-white" />
              <span>Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}</span>
            </div>
          </div>
        </div>

        {/* Question Progress Bar */}
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#E9B44C] transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 border border-[#E6D5C3] shadow-xs space-y-6 animate-fadeIn">
        
        {/* Question Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#CC5A3F] uppercase tracking-wider">
            <span>State Tag: {currentQ.stateCode}</span>
            {isAlreadyCompleted && (
              <span className="text-[#5A7D61] flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Already Mastered (+50 XP)
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2B3A67] leading-snug">
            {currentQ.question}
          </h2>
        </div>

        {/* Options List */}
        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === currentQ.correctIndex;

            let optionStyle = 'bg-white text-[#433E37] border-[#E6D5C3] hover:bg-[#E6D5C3]/30';
            if (isSelected) {
              optionStyle = 'bg-[#E6D5C3]/50 text-[#2B3A67] border-[#CC5A3F] font-bold';
            }

            if (isSubmitted) {
              if (isCorrectOption) {
                optionStyle = 'bg-[#5A7D61] text-white border-[#5A7D61] font-bold';
              } else if (isSelected && !isCorrectOption) {
                optionStyle = 'bg-[#CC5A3F] text-white border-[#CC5A3F] font-bold';
              }
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => handleSelectOption(idx)}
                className={`w-full p-4 rounded-2xl border text-left text-sm sm:text-base transition-all flex items-center justify-between gap-3 ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#CC5A3F] text-white' : 'bg-[#E6D5C3] text-[#2B3A67]'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span>{opt}</span>
                </div>

                {isSubmitted && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                )}
                {isSubmitted && isSelected && !isCorrectOption && (
                  <XCircle className="w-5 h-5 text-white shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Button & Instant Feedback */}
        {!isSubmitted ? (
          <button
            disabled={selectedOption === null}
            onClick={handleSubmitAnswer}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-xs ${
              selectedOption !== null
                ? 'bg-[#CC5A3F] hover:bg-[#b84f36] text-white cursor-pointer'
                : 'bg-[#E6D5C3]/40 text-[#8B7E6E] border border-[#E6D5C3] cursor-not-allowed'
            }`}
          >
            Submit Answer & Reveal Heritage Lore
          </button>
        ) : (
          <div className="space-y-4 animate-fadeIn">
            
            {/* Explanation Callout Box */}
            <div className={`p-5 rounded-2xl border space-y-2 ${
              selectedOption === currentQ.correctIndex
                ? 'bg-[#5A7D61] border-[#5A7D61] text-white'
                : 'bg-[#CC5A3F] border-[#CC5A3F] text-white'
            }`}>
              <div className="flex items-center justify-between font-serif font-bold text-base">
                <span>
                  {selectedOption === currentQ.correctIndex ? '🎉 Correct Answer! (+50 XP)' : '❌ Incorrect Answer'}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed opacity-95">
                {currentQ.explanation}
              </p>
            </div>

            {/* Cultural Fun Fact Card */}
            <div className="p-4 rounded-2xl bg-[#F9F6F2] border border-[#E6D5C3] text-[#433E37] text-xs sm:text-sm space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#CC5A3F] text-xs uppercase tracking-wider">
                <Lightbulb className="w-4 h-4 text-[#CC5A3F]" />
                <span>Trivia Fun Fact:</span>
              </div>
              <p className="italic text-[#433E37]">
                "{currentQ.funFact}"
              </p>
            </div>

            {/* Next Question / Reset Controls */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                onClick={handleResetQuiz}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6D5C3] text-[#2B3A67] hover:bg-[#CC5A3F] hover:text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Restart Quiz</span>
              </button>

              {currentIndex < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-xs sm:text-sm shadow-xs transition-all"
                >
                  <span>Next Question</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-[#E9B44C] text-[#2B3A67] font-bold text-center text-xs">
                  🏆 Quiz Complete! Perfect Score: {score} / {QUIZ_QUESTIONS.length}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
