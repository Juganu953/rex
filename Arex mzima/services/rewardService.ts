
/**
 * ReferralFlow AI - Reward & Milestone Engine
 */

export interface RewardBreakdown {
  baseAmount: number; // KSh
  dataBonusMB: number; // MB
  qualifiedCount: number;
  totalLeads: number;
  message: string;
}

export const calculateRewards = (agentName: string, leads: any[]): RewardBreakdown => {
  const qualifiedLeads = leads.filter(l => l.status === 'qualified' || l.status === 'converted');
  const totalLeads = leads.length;

  // Rules: 
  // 1. 50 KSh per qualified lead
  // 2. 100MB data bundle bonus for every 5 leads (total)
  // FEEDBACK UPDATE: Data bundles now have "Extended 30-Day Validity"
  
  const baseAmount = qualifiedLeads.length * 50;
  const milestonesReached = Math.floor(totalLeads / 5);
  const dataBonusMB = milestonesReached * 100;

  let message = `Habari ${agentName}! You're crushing it! 🚀\n\n`;
  message += `You've just hit your ${totalLeads}th referral milestone. Because of your hard work, our network is growing stronger. Your impact is real!`;
  
  return {
    baseAmount,
    dataBonusMB,
    qualifiedCount: qualifiedLeads.length,
    totalLeads,
    message
  };
};
