import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, Lightbulb, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'kalaguru';
  text: string;
  time: string;
}

export const KalaGuruChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'kalaguru',
      text: 'Namaste! I am **KalaGuru**, your AI guide to Indian Handicrafts and Cultural Heritage. Ask me anything about traditional tools, step-by-step masterclasses, GI tags, artisan history, or saree care tips!',
      time: 'Just now'
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const SUGGESTED_PROMPTS = [
    'How do I care for my pure Kanjeevaram silk saree with silver zari?',
    'Explain the traditional tools used in Jaipur Blue Pottery',
    'What is the secret soil formula used to darken Bidriware?',
    'How is 4,000-year-old Dhokra lost-wax casting performed?'
  ];

  const handleSend = async (textToSend?: string) => {
    const prompt = (textToSend || inputPrompt).trim();
    if (!prompt || loading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: prompt,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/kalaguru', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        throw new Error('Failed to communicate with KalaGuru AI server');
      }

      const data = await response.json();
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'kalaguru',
        text: data.reply || 'I am glad to share our craft heritage with you!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Error fetching KalaGuru response:', err);
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        sender: 'kalaguru',
        text: 'I encountered an issue connecting to my knowledge base. Please ensure your Gemini API key is configured or try again in a moment.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#2B3A67] text-white rounded-3xl p-6 sm:p-8 border border-[#2B3A67] shadow-sm space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#5A7D61] p-0.5 shadow-md">
            <div className="w-full h-full bg-[#2B3A67] rounded-[14px] flex items-center justify-center">
              <Bot className="w-7 h-7 text-[#E9B44C]" />
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E9B44C]/20 text-[#E9B44C] border border-[#E9B44C]/40 text-[10px] font-bold">
              <Sparkles className="w-3 h-3 text-[#E9B44C]" />
              <span>Powered by Gemini AI</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#FDFBF7]">
              Ask KalaGuru - AI Craft Historian
            </h1>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#E6D5C3]">
          Get real-time answers about traditional Indian handicraft techniques, raw material formulas, preservation advice, and regional history.
        </p>
      </div>

      {/* Chat Messages Window */}
      <div className="bg-[#FDFBF7] rounded-3xl border border-[#E6D5C3] p-4 sm:p-6 shadow-xs flex flex-col h-[520px]">
        
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                msg.sender === 'user' ? 'bg-[#CC5A3F] text-white' : 'bg-[#2B3A67] text-[#E9B44C]'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm space-y-1 shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-[#CC5A3F] text-white font-medium rounded-tr-none'
                  : 'bg-[#F9F6F2] text-[#433E37] border border-[#E6D5C3] rounded-tl-none'
              }`}>
                <div className="whitespace-pre-line leading-relaxed">
                  {msg.text}
                </div>
                <div className={`text-[10px] opacity-70 text-right ${
                  msg.sender === 'user' ? 'text-white' : 'text-[#8B7E6E]'
                }`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#2B3A67] text-[#E9B44C] flex items-center justify-center">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 rounded-2xl bg-[#F9F6F2] text-[#8B7E6E] border border-[#E6D5C3] text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#CC5A3F] animate-bounce" />
                <span>KalaGuru is consulting cultural manuscripts...</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Prompts */}
        <div className="py-3 border-t border-[#E6D5C3] space-y-2">
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#CC5A3F] uppercase tracking-wider">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Suggested Craft Prompts:</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {SUGGESTED_PROMPTS.map((promptText, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(promptText)}
                className="px-3 py-1.5 rounded-xl bg-[#F9F6F2] hover:bg-[#E6D5C3]/50 text-[#2B3A67] border border-[#E6D5C3] text-xs whitespace-nowrap transition-all text-left font-medium"
              >
                {promptText}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#E6D5C3]">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
            placeholder="Ask KalaGuru about any craft, tool, GI tag, or technique..."
            className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#E6D5C3] text-[#433E37] placeholder-[#8B7E6E]/60 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5A3F]"
          />

          <button
            disabled={!inputPrompt.trim() || loading}
            onClick={() => handleSend()}
            className={`p-3 rounded-2xl font-bold transition-all shadow-xs ${
              inputPrompt.trim() && !loading
                ? 'bg-[#CC5A3F] hover:bg-[#b84f36] text-white'
                : 'bg-[#E6D5C3] text-[#8B7E6E] cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>

    </div>
  );
};
