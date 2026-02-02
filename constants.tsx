
import { Challenge, Submission, Badge, Hackathon, HackathonTeam } from './types';

export const MOCK_HACKATHONS: Hackathon[] = [
  {
    id: 'h-stark',
    title: 'Starknet Bitcoin & Privacy Hackathon',
    organizer: 'Starknet Foundation',
    description: 'Explore the intersection of Bitcoin security and Starknet privacy. Build protocols that scale privacy for the world using ZK-STARKs.',
    prizePool: 15000,
    startDate: '2026-02-01',
    endDate: '2026-02-28',
    status: 'Upcoming',
    bannerUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop',
    location: 'Virtual',
    technologies: ['Cairo', 'Starknet', 'Rust'],
    tracks: [
      { id: 't-privacy', title: 'Privacy Protocols', description: 'Zero-knowledge proofs for Bitcoin state.', prize: 8000 },
      { id: 't-scaling', title: 'Scaling Bitcoin', description: 'Rollup solutions using Cairo.', prize: 7000 }
    ]
  },
  {
    id: 'h-1',
    title: 'Global DeFi Summit 2024',
    organizer: 'Solana Labs',
    description: 'Build the next generation of decentralized finance protocols. Focus on scalability and user experience.',
    prizePool: 50000,
    startDate: '2024-11-01',
    endDate: '2024-12-15',
    status: 'Live',
    bannerUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop',
    location: 'San Francisco, CA',
    technologies: ['Solidity', 'Web3', 'React'],
    tracks: [
      { id: 't1', title: 'Lending Protocols', description: 'Innovative lending/borrowing mechanisms.', prize: 20000 },
      { id: 't2', title: 'AI in DeFi', description: 'Autonomous agents for portfolio management.', prize: 15000 },
      { id: 't3', title: 'UX/UI Innovation', description: 'Making crypto as easy as banking.', prize: 15000 }
    ]
  }
];

export const MOCK_TEAMS: HackathonTeam[] = [
  { id: 'tm-1', name: 'ZkWarriors', leader: 'Sarah Chen', members: ['Sarah Chen', 'Mark V.'], maxMembers: 3, isRecruiting: true, lookingFor: ['Cairo Dev'] },
  { id: 'tm-2', name: 'PrivacyFirst', leader: 'John Doe', members: ['John Doe'], maxMembers: 3, isRecruiting: true, lookingFor: ['Frontend', 'UI Designer'] },
  { id: 'tm-3', name: 'Alpha Builders', leader: 'Elena R.', members: ['Elena R.', 'Leo K.', 'Sofia M.'], maxMembers: 3, isRecruiting: false },
];

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'ch-1',
    title: 'React & Tailwind Dashboard',
    description: 'Build a high-performance analytics dashboard using React 18 and Tailwind CSS.',
    difficulty: 'Medium',
    reward: 500,
    rewardType: 'Bounty',
    tags: ['Frontend', 'React', 'UI/UX'],
    companyName: 'TechFlow Inc.',
    status: 'Open'
  },
  {
    id: 'ch-2',
    title: 'Advanced Rust Backend',
    description: 'Implement a distributed key-value store with raft consensus in Rust.',
    difficulty: 'Hard',
    reward: 1200,
    rewardType: 'Bounty',
    tags: ['Backend', 'Rust', 'Systems'],
    companyName: 'Solana Labs',
    status: 'Open'
  },
  {
    id: 'ch-3',
    title: 'Senior Frontend Lead Role',
    description: 'Complete our technical audit dashboard fix to qualify for an immediate Senior Frontend Lead interview.',
    difficulty: 'Hard',
    reward: 'Senior Lead',
    rewardType: 'Full-Time',
    tags: ['Architecture', 'React', 'Lead'],
    companyName: 'Nexis Systems',
    status: 'Open'
  },
  {
    id: 'ch-4',
    title: 'Cairo Smart Contract Audit',
    description: 'Audit our privacy-preserving contract to win a 3-month high-tier contract role.',
    difficulty: 'Medium',
    reward: '3m Contract',
    rewardType: 'Contract',
    tags: ['Security', 'Cairo', 'Starknet'],
    companyName: 'Privacy Labs',
    status: 'Open'
  }
];

export const MOCK_BADGES: Badge[] = [
  { 
    id: 'b-1', 
    name: 'Frontend Master', 
    iconType: 'frontend', 
    description: 'Advanced React & Component Design', 
    achievement: 'TOP 5%',
    verifiedAt: 'Verified Oct 2023'
  },
  { 
    id: 'b-2', 
    name: 'Backend Architect', 
    iconType: 'backend', 
    description: 'Node.js API Development & DB Design', 
    achievement: 'PASSED',
    verifiedAt: 'Verified Sep 2023'
  }
];

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    challengeId: 'ch-1',
    studentId: 'st-1',
    studentName: 'Alex Johnson',
    challengeTitle: 'React & Tailwind Dashboard',
    status: 'Graded',
    score: 94,
    submittedAt: '2023-11-20',
    feedback: 'Excellent attention to detail on the responsive layout.'
  }
];
