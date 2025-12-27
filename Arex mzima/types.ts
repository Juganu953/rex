
export enum UserRole {
  BUSINESS = 'BUSINESS',
  AGENT = 'AGENT'
}

export enum RewardType {
  M_PESA = 'M-Pesa',
  AIRTIME = 'Airtime',
  DATA = 'Data Bundle'
}

export interface RewardTier {
  id: string;
  threshold: number; // e.g. 10 leads
  rewardValue: number; // e.g. 600 KSh
  label: string; // e.g. "Bronze", "Silver", "Power User"
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Campaign {
  id: string;
  title: string;
  businessName: string;
  description: string;
  baseRewardValue: number;
  rewardType: RewardType;
  status: 'active' | 'paused' | 'completed';
  leadsGenerated: number;
  rewardTiers?: RewardTier[];
}

export interface Lead {
  id: string;
  campaignId: string;
  agentId: string;
  name: string;
  phone: string;
  email: string;
  status: 'pending' | 'qualified' | 'converted' | 'rejected';
  aiScore: number;
  aiReasoning?: string;
  createdAt: string;
}

export interface AgentPerformance {
  id: string;
  name: string;
  avatar?: string;
  qualifiedLeads: number;
  conversions: number;
  conversionRate: number;
  totalEarned: number;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  balance: number;
}
