export type StopCategory = 
  | 'journey-start'
  | 'food'
  | 'viewpoint'
  | 'stay'
  | 'fuel'
  | 'people'
  | 'activity'
  | 'random'
  | 'journey-end';

export type JourneyStatus = 'live' | 'completed';
export type PrivacyLevel = 'public' | 'friends' | 'private';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  journeysCount: number;
  stopsCount: number;
  followersCount: number;
  followingCount: number;
}

export interface Stop {
  id: string;
  userId: string;
  user: User;
  journeyId: string;
  journeyName: string;
  category: StopCategory;
  photos: string[];
  note: string;
  location: string;
  timestamp: string;
  dayLabel?: string;
  timeLabel?: string;
  isPrivate: boolean;
  isMustTry: boolean;
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export interface Journey {
  id: string;
  userId: string;
  user: User;
  title: string;
  description?: string;
  coverPhoto: string;
  status: JourneyStatus;
  privacy: PrivacyLevel;
  stops: Stop[];
  stopsCount: number;
  daysCount: number;
  route: string;
  distance?: string;
  tags?: string[];
  createdAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  text: string;
  timestamp: string;
  likesCount: number;
  replies?: Comment[];
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'new-stop';
  userId: string;
  user: User;
  message: string;
  timestamp: string;
  isRead: boolean;
  stopId?: string;
  journeyId?: string;
}
