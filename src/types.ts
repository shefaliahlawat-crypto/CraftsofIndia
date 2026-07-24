export type Region = 'North' | 'South' | 'East' | 'West' | 'Central' | 'North-East';

export type CraftCategory = 
  | 'Textile & Embroidery' 
  | 'Traditional Painting' 
  | 'Metalwork & Inlay' 
  | 'Pottery & Ceramics' 
  | 'Woodcraft & Carving' 
  | 'Stone & Terracotta';

export interface TraditionalTool {
  id: string;
  name: string;
  hindiName?: string;
  description: string;
  materialUsed: string;
  usage: string;
  imageUrl: string;
}

export interface CreationStep {
  stepNumber: number;
  title: string;
  duration: string;
  description: string;
  artisanTip: string;
  imageUrl: string;
}

export interface Craft {
  id: string;
  name: string;
  hindiName: string;
  state: string;
  stateCode: string; // e.g. 'RJ', 'KA', 'OR', 'JK', 'UP', 'TN', 'WB', 'MH', 'AS', 'GJ', 'TG', 'AP'
  region: Region;
  category: CraftCategory;
  summary: string;
  description: string;
  giTag: string; // e.g. "GI Tagged 2005"
  giYear: number;
  artisanHub: string; // e.g. "Kanchipuram, Tamil Nadu"
  heroImage: string;
  funFacts: string[];
  history: string;
  traditionalTools: TraditionalTool[];
  creationSteps: CreationStep[];
}

export interface StateInfo {
  code: string;
  name: string;
  region: Region;
  capital: string;
  famousCraftsCount: number;
  description: string;
  culturalFact: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  category: 'Explorer' | 'Quiz' | 'Masterclass' | 'Community';
  unlocked: boolean;
}

export interface UserProgress {
  xp: number;
  level: number;
  levelTitle: string;
  streakDays: number;
  exploredCraftIds: string[];
  exploredStateCodes: string[];
  completedStepMasterclasses: string[];
  completedQuizIds: string[];
  unlockedBadgeIds: string[];
}

export interface QuizQuestion {
  id: string;
  stateCode: string;
  craftId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFact: string;
}

export interface ForumComment {
  id: string;
  authorName: string;
  authorRole: 'Master Artisan' | 'Heritage Enthusiast' | 'Student Explorer' | 'Craft Researcher';
  authorAvatar: string;
  content: string;
  createdAt: string;
  isVerifiedArtisan?: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  authorName: string;
  authorRole: 'Master Artisan' | 'Heritage Enthusiast' | 'Student Explorer' | 'Craft Researcher';
  authorAvatar: string;
  isVerifiedArtisan?: boolean;
  stateCode: string;
  stateName: string;
  craftTag: string;
  category: 'Artisan Showcase' | 'Techniques & Tools' | 'Heritage & GI Tags' | 'Ethical Sourcing';
  content: string;
  imageUrl?: string;
  likes: number;
  likedByMe?: boolean;
  comments: ForumComment[];
  createdAt: string;
}
