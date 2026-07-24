import { ForumPost } from '../types';

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    title: 'How we preserve 4,000-year-old Dhokra lost-wax molds in Bikna village',
    authorName: 'Master Craftsman Subho Karmakar',
    authorRole: 'Master Artisan',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    isVerifiedArtisan: true,
    stateCode: 'WB',
    stateName: 'West Bengal',
    craftTag: 'Dhokra Metalwork',
    category: 'Artisan Showcase',
    content: 'Namaste fellow craft lovers! I am a 5th generation Dhokra metal artisan from Bikna, Bankura. Many people ask how we get natural bee wax threads so fine without breaking. The secret lies in adding 10% Sal tree resin (Dhuna) to warm beeswax before extruding through our wooden Pichki syringes. Here in Bankura, we are training 25 young village apprentices to keep this Bronze Age technique alive!',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    likes: 42,
    likedByMe: false,
    createdAt: '2 hours ago',
    comments: [
      {
        id: 'comm-1',
        authorName: 'Ananya Roy',
        authorRole: 'Heritage Enthusiast',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        content: 'Fascinating, Subho ji! Where do you source the termite mound clay for the inner core?',
        createdAt: '1 hour ago'
      },
      {
        id: 'comm-2',
        authorName: 'Master Craftsman Subho Karmakar',
        authorRole: 'Master Artisan',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
        isVerifiedArtisan: true,
        content: 'We gather termite clay from local forest borders after monsoon rains. Termite saliva enzymes give natural heat resilience!',
        createdAt: '45 mins ago'
      }
    ]
  },
  {
    id: 'post-2',
    title: 'Spotting authentic Kanjeevaram Silk with 3 simple home tests',
    authorName: 'Dr. Meenakshi Sundaram',
    authorRole: 'Craft Researcher',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    isVerifiedArtisan: false,
    stateCode: 'TN',
    stateName: 'Tamil Nadu',
    craftTag: 'Kanjeevaram Silk',
    category: 'Ethical Sourcing',
    content: 'With so many power-loom imitations in the market, here are 3 authentic handloom tests:\n1. The Zari Burn Test: Pull a loose zari strand and burn it. Pure silk core smells like burnt hair, leaving reddish ash.\n2. The Korvai Joint Check: Look closely at where border meets body. You will see a tight zig-zag interlocking (Petni) thread weave.\n3. Weight & Drape: Authentic mulberry silk with pure silver zari is dense and heavy (approx 1.2kg+). Always insist on the GI Hologram Seal!',
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    likes: 68,
    likedByMe: true,
    createdAt: '5 hours ago',
    comments: [
      {
        id: 'comm-3',
        authorName: 'Karthik Raja',
        authorRole: 'Student Explorer',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        content: 'Thank you! The Korvai zig-zag tip is extremely helpful when shopping in Kanchipuram societies.',
        createdAt: '3 hours ago'
      }
    ]
  },
  {
    id: 'post-3',
    title: 'Restoring traditional Jaipur Blue Pottery formulas with local quartz',
    authorName: 'Ramprasad Kripal',
    authorRole: 'Master Artisan',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    isVerifiedArtisan: true,
    stateCode: 'RJ',
    stateName: 'Rajasthan',
    craftTag: 'Jaipur Blue Pottery',
    category: 'Techniques & Tools',
    content: 'Hello craft community! We are experimenting with reviving late 19th-century cobalt oxide recipes passed down by Shri Kripal Singh ji. One challenge is maintaining exact kiln temperatures in rainy weather. Does anyone have experience adjusting Multani Mitti proportions when humidity spikes in North India?',
    imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800',
    likes: 31,
    likedByMe: false,
    createdAt: '1 day ago',
    comments: []
  }
];
