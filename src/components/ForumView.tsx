import React, { useState } from 'react';
import { MessageSquare, Heart, PlusCircle, Search, MapPin, Tag, CheckCircle2, User, Send, X, Sparkles, Filter } from 'lucide-react';
import { ForumPost, ForumComment } from '../types';
import { INITIAL_FORUM_POSTS } from '../data/forumData';
import { INDIAN_STATES } from '../data/statesData';

interface ForumViewProps {
  onAddXp: (amount: number, reason: string) => void;
  defaultCraftTag?: string;
}

export const ForumView: React.FC<ForumViewProps> = ({ onAddXp, defaultCraftTag }) => {
  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_FORUM_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>(defaultCraftTag || '');
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

  // New Post Form State
  const [newTitle, setNewTitle] = useState<string>('');
  const [newAuthorName, setNewAuthorName] = useState<string>('');
  const [newAuthorRole, setNewAuthorRole] = useState<'Master Artisan' | 'Heritage Enthusiast' | 'Student Explorer' | 'Craft Researcher'>('Heritage Enthusiast');
  const [newStateCode, setNewStateCode] = useState<string>('RJ');
  const [newCraftTag, setNewCraftTag] = useState<string>('Jaipur Blue Pottery');
  const [newCategory, setNewCategory] = useState<'Artisan Showcase' | 'Techniques & Tools' | 'Heritage & GI Tags' | 'Ethical Sourcing'>('Techniques & Tools');
  const [newContent, setNewContent] = useState<string>('');
  const [newImageUrl, setNewImageUrl] = useState<string>('');

  // Comment input state per post ID
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const CATEGORIES = ['All', 'Artisan Showcase', 'Techniques & Tools', 'Heritage & GI Tags', 'Ethical Sourcing'];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.craftTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.stateName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = p.likedByMe;
        if (!isLiked) {
          onAddXp(10, 'Liked an artisan forum post');
        }
        return {
          ...p,
          likes: isLiked ? p.likes - 1 : p.likes + 1,
          likedByMe: !isLiked
        };
      }
      return p;
    }));
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    const newComment: ForumComment = {
      id: `comm-${Date.now()}`,
      authorName: 'You (Heritage Explorer)',
      authorRole: 'Heritage Enthusiast',
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      content: text,
      createdAt: 'Just now'
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    }));

    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
    onAddXp(20, 'Contributed comment to artisan forum discussion');
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent || !newAuthorName) return;

    const stateObj = INDIAN_STATES.find(s => s.code === newStateCode);

    const createdPost: ForumPost = {
      id: `post-${Date.now()}`,
      title: newTitle,
      authorName: newAuthorName,
      authorRole: newAuthorRole,
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      isVerifiedArtisan: newAuthorRole === 'Master Artisan',
      stateCode: newStateCode,
      stateName: stateObj ? stateObj.name : 'India',
      craftTag: newCraftTag,
      category: newCategory,
      content: newContent,
      imageUrl: newImageUrl || undefined,
      likes: 1,
      likedByMe: true,
      comments: [],
      createdAt: 'Just now'
    };

    setPosts([createdPost, ...posts]);
    setShowCreateModal(false);

    // Reset Form
    setNewTitle('');
    setNewContent('');
    setNewImageUrl('');
    
    onAddXp(100, 'Published a new discussion topic in Artisan Community Forum');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Forum Header Banner */}
      <div className="bg-[#2B3A67] text-white rounded-3xl p-6 sm:p-8 border border-[#2B3A67] shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9B44C]/20 text-[#E9B44C] text-xs font-bold border border-[#E9B44C]/40">
              <MessageSquare className="w-4 h-4 text-[#E9B44C]" />
              <span>Artisan & Enthusiast Community Forums</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#FDFBF7] mt-2">
              Preserving Craft Legacies Together
            </h1>
            <p className="text-xs sm:text-sm text-[#E6D5C3] mt-1 font-light">
              Exchange technical secrets, discuss GI tag protections, raw material sourcing, and artisan stories.
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-xs sm:text-sm shadow-xs transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Start New Forum Topic (+100 XP)</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          {/* Search Bar */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E9B44C]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions, tags, states..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/10 border border-white/20 text-[#FDFBF7] text-xs sm:text-sm placeholder-[#E6D5C3]/70 focus:outline-none focus:ring-2 focus:ring-[#E9B44C]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#E9B44C] text-[#2B3A67] shadow-xs'
                    : 'bg-white/10 text-[#E6D5C3] border border-white/20 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {filteredPosts.length === 0 ? (
          <div className="p-8 text-center bg-[#FDFBF7] rounded-3xl border border-[#E6D5C3] text-[#8B7E6E]">
            No forum discussions found matching your search.
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#FDFBF7] rounded-3xl border border-[#E6D5C3] p-5 sm:p-7 shadow-xs space-y-4 animate-fadeIn"
            >
              
              {/* Post Author Bar */}
              <div className="flex items-start justify-between gap-3 border-b border-[#E6D5C3] pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#E6D5C3] shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-[#2B3A67] text-sm sm:text-base">
                        {post.authorName}
                      </span>
                      {post.isVerifiedArtisan && (
                        <span className="px-2 py-0.5 rounded-full bg-[#5A7D61] text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                          <CheckCircle2 className="w-3 h-3 text-white" />
                          <span>Verified Artisan</span>
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#8B7E6E] flex items-center gap-2">
                      <span>{post.authorRole}</span>
                      <span>•</span>
                      <span>{post.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* State Tag & Category Pill */}
                <div className="flex flex-wrap items-center justify-end gap-1.5 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded-full bg-[#F9F6F2] text-[#2B3A67] border border-[#E6D5C3]">
                    📍 {post.stateName}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#E9B44C]/20 text-[#CC5A3F] border border-[#E9B44C]/40">
                    #{post.craftTag}
                  </span>
                </div>
              </div>

              {/* Post Title & Content */}
              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#2B3A67]">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#433E37] leading-relaxed whitespace-pre-line">
                  {post.content}
                </p>

                {/* Optional Image Attachment */}
                {post.imageUrl && (
                  <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#E6D5C3] border border-[#E6D5C3] mt-3">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>

              {/* Post Footer Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-[#E6D5C3]">
                <button
                  onClick={() => handleLikePost(post.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    post.likedByMe
                      ? 'bg-[#CC5A3F] text-white shadow-xs'
                      : 'bg-[#F9F6F2] text-[#2B3A67] border border-[#E6D5C3] hover:bg-[#E6D5C3]/40'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.likedByMe ? 'text-white fill-white' : ''}`} />
                  <span>{post.likes} Upvotes</span>
                </button>

                <div className="text-xs text-[#8B7E6E] font-medium">
                  {post.comments.length} Comments
                </div>
              </div>

              {/* Comments Thread */}
              <div className="space-y-3 pt-2 bg-[#F9F6F2] p-4 rounded-2xl border border-[#E6D5C3]">
                {post.comments.map((comm) => (
                  <div key={comm.id} className="flex items-start gap-3 text-xs bg-white p-3 rounded-xl border border-[#E6D5C3] shadow-xs">
                    <img
                      src={comm.authorAvatar}
                      alt={comm.authorName}
                      className="w-7 h-7 rounded-full object-cover shrink-0 border border-[#E6D5C3]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#2B3A67]">{comm.authorName}</span>
                        {comm.isVerifiedArtisan && (
                          <span className="text-[10px] text-[#5A7D61] font-bold">✓ Master Artisan</span>
                        )}
                        <span className="text-[#8B7E6E] text-[10px]">• {comm.createdAt}</span>
                      </div>
                      <p className="text-[#433E37] leading-relaxed">{comm.content}</p>
                    </div>
                  </div>
                ))}

                {/* Add Comment Input */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAddComment(post.id); }}
                    placeholder="Write a respectful reply or artisan tip..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-xs focus:outline-none focus:ring-1 focus:ring-[#CC5A3F]"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="px-4 py-2 rounded-xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </button>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

      {/* CREATE NEW FORUM TOPIC MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#FDFBF7] text-[#433E37] rounded-3xl border border-[#E6D5C3] shadow-2xl p-6 sm:p-8 space-y-5 my-auto max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-[#E6D5C3] pb-4">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2B3A67] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#CC5A3F]" />
                <span>Start New Artisan Forum Topic</span>
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 rounded-full hover:bg-[#E6D5C3]/40 text-[#433E37]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">Topic Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. How we treat natural dyes before weaving in Pochampally..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-sm focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newAuthorName}
                    onChange={(e) => setNewAuthorName(e.target.value)}
                    placeholder="e.g. Master Artisan Ramesh"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-sm focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">User Role</label>
                  <select
                    value={newAuthorRole}
                    onChange={(e: any) => setNewAuthorRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-sm focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                  >
                    <option value="Master Artisan">Master Artisan</option>
                    <option value="Heritage Enthusiast">Heritage Enthusiast</option>
                    <option value="Student Explorer">Student Explorer</option>
                    <option value="Craft Researcher">Craft Researcher</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">State</label>
                  <select
                    value={newStateCode}
                    onChange={(e) => setNewStateCode(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-xs font-bold focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                  >
                    {INDIAN_STATES.map(st => (
                      <option key={st.code} value={st.code}>{st.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">Craft Tag</label>
                  <input
                    type="text"
                    required
                    value={newCraftTag}
                    onChange={(e) => setNewCraftTag(e.target.value)}
                    placeholder="e.g. Madhubani Painting"
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-xs focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-xs font-bold focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                  >
                    <option value="Artisan Showcase">Artisan Showcase</option>
                    <option value="Techniques & Tools">Techniques & Tools</option>
                    <option value="Heritage & GI Tags">Heritage & GI Tags</option>
                    <option value="Ethical Sourcing">Ethical Sourcing</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">Discussion Content</label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Share details about traditional tool preservation, workshop stories, or craft questions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-sm focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A67] uppercase mb-1">Photo Image URL (Optional)</label>
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-white border border-[#E6D5C3] text-[#433E37] text-xs focus:ring-2 focus:ring-[#CC5A3F] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E6D5C3]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#E6D5C3] text-[#2B3A67] text-xs font-bold hover:bg-[#CC5A3F] hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#CC5A3F] hover:bg-[#b84f36] text-white font-bold text-xs sm:text-sm shadow-xs transition-all"
                >
                  Publish Discussion (+100 XP)
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
