
/**
 * API Service Layer for NextHire Labs
 * Switch the 'MOCK_DELAY' to 0 and replace return statements with 
 * fetch/axios calls when your backend is ready.
 */

import { MOCK_CHALLENGES, MOCK_HACKATHONS, MOCK_SUBMISSIONS, MOCK_BADGES } from '../constants';
import { UserRole } from '../types';

const MOCK_DELAY = 800;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const ApiService = {
  // Auth
  async login(email: string, role: UserRole) {
    await delay(MOCK_DELAY);
    return { id: 'user-1', name: 'Alex Johnson', email, role, verified: false };
  },

  async updatePassword(current: string, next: string) {
    await delay(MOCK_DELAY * 2);
    return { success: true };
  },

  // Challenges
  async getChallenges() {
    await delay(MOCK_DELAY);
    return MOCK_CHALLENGES;
  },

  async getChallengeById(id: string) {
    await delay(MOCK_DELAY);
    return MOCK_CHALLENGES.find(c => c.id === id);
  },

  async submitSolution(data: { challengeId: string, projectName: string, repoUrl: string, demoUrl: string }) {
    await delay(MOCK_DELAY * 2);
    return { success: true, submissionId: 'sub-' + Math.random().toString(36).substr(2, 9) };
  },

  // Messaging
  async sendMessage(chatId: string, text: string) {
    await delay(200);
    // Fix: Added senderId to match the Message interface required by the frontend state
    return { 
      id: Date.now().toString(), 
      senderId: 'me',
      text, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
      isMe: true 
    };
  },

  async getMessages(chatId: string) {
    await delay(MOCK_DELAY);
    // return MOCK_MESSAGES
    return [];
  },

  // Hackathons
  async getHackathons() {
    await delay(MOCK_DELAY);
    return MOCK_HACKATHONS;
  },

  // Profile
  async updateProfile(profileData: any) {
    await delay(MOCK_DELAY);
    return { success: true, data: profileData };
  },

  // Wallet
  async getBalance() {
    await delay(MOCK_DELAY);
    return { available: 145000, currency: 'NGN' };
  }
};