import axios from "axios";
import { UserRole, Hackathon, Challenge, Submission, Badge } from "../types";

const API_URL = "http://localhost:8002/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export const ApiService = {
  // Auth
  async login(username: string, password: string): Promise<any> {
    const response = await api.post("/auth-token/", { username, password });
    const token = response.data.token;
    localStorage.setItem("auth_token", token);

    // Get user details
    const userResponse = await api.get("/users/me/");
    localStorage.setItem("user_id", userResponse.data.id);
    localStorage.setItem("user_role", userResponse.data.role);
    return userResponse.data;
  },

  async getCurrentUser() {
    const response = await api.get("/users/me/");
    return response.data;
  },

  async logout() {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_role");
  },

  async register(userData: any) {
    const response = await api.post("/users/", userData);
    return response.data;
  },

  async updatePassword(current: string, next: string) {
    const response = await api.post("/users/set_password/", {
      current_password: current,
      new_password: next,
    });
    return { success: true };
  },

  // Challenges
  async getChallenges(): Promise<Challenge[]> {
    const response = await api.get("/challenges/");
    return response.data.map((c: any) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      difficulty: c.difficulty,
      reward: c.reward,
      rewardType: c.reward_type,
      tags: c.tags,
      companyName: c.company_name,
      status: c.status,
    }));
  },

  async getChallengeById(id: string): Promise<Challenge | undefined> {
    try {
      const response = await api.get(`/challenges/${id}/`);
      const c = response.data;
      return {
        id: c.id,
        title: c.title,
        description: c.description,
        difficulty: c.difficulty,
        reward: c.reward,
        rewardType: c.reward_type,
        tags: c.tags,
        companyName: c.company_name,
        status: c.status,
      };
    } catch (e) {
      return undefined;
    }
  },

  async submitSolution(data: {
    challengeId?: string;
    hackathonId?: string;
    contentUrl: string;
  }) {
    const response = await api.post("/submissions/", {
      challenge: data.challengeId,
      hackathon: data.hackathonId,
      content_url: data.contentUrl,
      type: data.challengeId ? "Challenge" : "Hackathon",
    });
    return { success: true, submissionId: response.data.id };
  },

  // Messaging
  async sendMessage(receiverId: string, text: string) {
    const response = await api.post("/messages/", {
      receiver: receiverId,
      content: text,
    });
    return {
      id: response.data.id,
      senderId: "me",
      text: response.data.content,
      timestamp: response.data.timestamp,
      isMe: true,
    };
  },

  async getMessages(chatId: string) {
    const response = await api.get(`/messages/?user=${chatId}`);
    const currentUserId = localStorage.getItem("user_id");
    return response.data.map((msg: any) => ({
      id: msg.id,
      senderId: msg.sender === currentUserId ? "me" : msg.sender,
      text: msg.content,
      timestamp: msg.timestamp,
      isMe: msg.sender === currentUserId,
    }));
  },

  // Hackathons
  async getHackathons(): Promise<Hackathon[]> {
    const response = await api.get("/hackathons/");
    return response.data.map((h: any) => ({
      id: h.id,
      title: h.title,
      description: h.description,
      organizer: h.organizer_name,
      prizePool: parseFloat(h.prize_pool),
      startDate: h.start_date,
      endDate: h.end_date,
      tracks: h.tracks,
      bannerUrl: h.banner_url,
      status: h.status,
      location: h.location,
      technologies: h.technologies,
    }));
  },

  // Profile
  async updateProfile(id: string, profileData: any) {
    const response = await api.patch(`/users/${id}/`, profileData);
    return { success: true, data: response.data };
  },

  // Wallet
  async getBalance() {
    try {
      const response = await api.get("/wallets/my_wallet/");
      return { available: parseFloat(response.data.balance), currency: "NGN" };
    } catch (e) {
      return { available: 0, currency: "NGN" };
    }
  },

  // Admin
  async getAdminStats() {
    const response = await api.get("/admin-dashboard/stats/");
    return response.data;
  },

  async getAdminUsers() {
    const response = await api.get("/admin-dashboard/users/");
    return response.data;
  },

  async getAdminHackathons() {
    const response = await api.get("/admin-dashboard/hackathons/");
    return response.data;
  },

  async verifyUser(userId: string) {
    const response = await api.post(`/admin-dashboard/${userId}/verify_user/`);
    return response.data;
  },

  async banUser(userId: string) {
    const response = await api.post(`/admin-dashboard/${userId}/ban_user/`);
    return response.data;
  },

  async deleteHackathon(id: string) {
    const response = await api.post(`/admin-dashboard/${id}/delete_hackathon/`);
    return response.data;
  },
};
