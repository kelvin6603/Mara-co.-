export type Gender = 'Woman' | 'Man' | 'Non-Binary' | 'Everyone';

export type RelationshipGoal = 
  | 'Long-term relationship' 
  | 'Marriage-minded' 
  | 'Casual dating' 
  | 'New friends' 
  | 'Open to explore';

export interface LifestylePreferences {
  zodiac?: string;
  exercise?: 'Daily' | 'Often' | 'Sometimes' | 'Rarely';
  drinking?: 'Socially' | 'Never' | 'Frequent';
  smoking?: 'Non-smoker' | 'Socially' | 'Regular';
  pets?: 'Dog person' | 'Cat person' | 'Has pets' | 'Allergies' | 'None';
  communicationStyle?: 'Texting all day' | 'Phone call lover' | 'In-person focused' | 'Video chat fan';
  loveLanguage?: 'Quality Time' | 'Words of Affirmation' | 'Physical Touch' | 'Acts of Service' | 'Gifts';
}

export interface PersonalityPrompt {
  id: string;
  question: string;
  answer: string;
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  occupation: string;
  companyOrSchool?: string;
  education: string;
  bio: string;
  location: string;
  distanceMiles: number;
  heightCm?: number;
  religion?: string;
  relationshipGoal: RelationshipGoal;
  photos: string[];
  interests: string[];
  lifestyle: LifestylePreferences;
  prompts: PersonalityPrompt[];
  verified: boolean;
  compatibilityScore: number; // 0 - 100
  onlineStatus: 'online' | 'recently_active' | 'offline';
  lastActiveText?: string;
  instagramHandle?: string;
  spotifyTopArtist?: string;
  hasVoiceIntro?: boolean;
  voiceIntroUrl?: string;
  shortVideoUrl?: string;
}

export interface CompatibilityAnalysis {
  score: number;
  compatibilityTier: string;
  summary: string;
  keyStrengths: string[];
  potentialConversationTopics: string[];
}

export interface Match {
  id: string;
  profile: UserProfile;
  matchedAt: string;
  lastMessage?: string;
  lastMessageTimestamp?: string;
  unreadCount: number;
  isSuperLike?: boolean;
  isBoosted?: boolean;
  compatibility?: CompatibilityAnalysis;
}

export interface ChatMessage {
  id: string;
  matchId: string;
  senderId: string; // 'current_user' or profile.id
  receiverId?: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  type: 'text' | 'image' | 'voice' | 'icebreaker' | 'gif';
  mediaUrl?: string;
  voiceDurationSec?: number;
  reactions?: { [emoji: string]: number }; // e.g. { '❤️': 1 }
}

export interface FilterSettings {
  ageRange: [number, number];
  distanceMaxMiles: number;
  interests: string[];
  verifiedOnly: boolean;
  relationshipGoals: RelationshipGoal[];
  religionFilter: string[];
  educationFilter: string[];
  minHeightCm: number;
  lifestyle: Partial<LifestylePreferences>;
}

export interface NotificationItem {
  id: string;
  type: 'match' | 'like' | 'superlike' | 'message' | 'profile_view' | 'safety';
  title: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  avatar?: string;
  profileId?: string;
}

export type SubscriptionTier = 'FREE' | 'PLUS' | 'GOLD' | 'VIP';

export interface UserSubscription {
  tier: SubscriptionTier;
  expiresAt?: string;
  boostsRemaining: number;
  superLikesRemaining: number;
  unlimitedLikes: boolean;
  passportActive: boolean;
  passportCity?: string;
  incognitoActive: boolean;
}

export interface SafetyCheckResult {
  safetyScore: number;
  status: 'VERIFIED_SAFE' | 'LOW_RISK' | 'NEEDS_CAUTION';
  trustBadges: string[];
  insights: string;
  recommendations: string[];
}
