
export enum UserRole {
  STUDENT = 'STUDENT',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
  verified: boolean;
}

export interface HackathonTrack {
  id: string;
  title: string;
  description: string;
  prize: number;
}

export interface HackathonTeam {
  id: string;
  name: string;
  leader: string;
  members: string[];
  maxMembers: number;
  isRecruiting: boolean;
  lookingFor?: string[];
}

export interface Hackathon {
  id: string;
  title: string;
  description: string;
  organizer: string;
  prizePool: number;
  startDate: string;
  endDate: string;
  tracks: HackathonTrack[];
  bannerUrl?: string;
  status: 'Upcoming' | 'Live' | 'Ended';
  location: string;
  technologies: string[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  reward: number | string; // Can be a monetary amount or a job role description
  rewardType: 'Bounty' | 'Full-Time' | 'Part-Time' | 'Contract';
  tags: string[];
  companyName: string;
  status: 'Open' | 'Closed' | 'Draft';
}

export interface Submission {
  id: string;
  challengeId: string;
  studentId: string;
  studentName: string;
  challengeTitle: string;
  status: 'Pending' | 'Graded' | 'Rejected';
  score?: number;
  submittedAt: string;
  feedback?: string;
  type?: 'Challenge' | 'Hackathon';
}

export interface Badge {
  id: string;
  name: string;
  iconType: 'frontend' | 'backend' | 'event';
  description: string;
  achievement: 'TOP 5%' | 'PASSED' | 'WINNER';
  verifiedAt: string;
}
