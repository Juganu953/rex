
/**
 * ReferralFlow AI - Lead Qualification Algorithm
 * 
 * ALGORITHM: qualifyAndRewardLead
 * INPUT: lead (Object), campaign (Object), existingLeads (Array)
 * OUTPUT: Result (Object { status, score, rewardType, message })
 */

/*
  FUNCTION qualifyAndRewardLead(lead, campaign, existingLeads):
    
    // 1. DUPLICATE CHECK
    IF existingLeads.FIND(l => l.phone === lead.phone AND l.campaignId === campaign.id) THEN
      RETURN { status: 'REJECTED', message: 'Duplicate lead detected for this campaign.' }
    
    // 2. CONTACT VALIDITY
    IF NOT isValidKenyanPhone(lead.phone) THEN
      RETURN { status: 'REJECTED', message: 'Invalid phone number format.' }

    // 3. INTEREST CATEGORIZATION
    let score = 0
    let rewardType = 'AIRTIME'

    IF lead.interestLevel === 'HIGH' THEN
      score = 85 + random(0, 15)
      rewardType = 'M-PESA'
    ELSE IF lead.interestLevel === 'MEDIUM' THEN
      score = 60 + random(0, 20)
      rewardType = 'DATA'
    ELSE
      score = 30 + random(0, 25)
      rewardType = 'AIRTIME'

    // 4. LOCATION BOOST (Business Preference)
    IF campaign.targetLocation AND lead.location === campaign.targetLocation THEN
      score += 10
    
    // 5. FINAL DECISION
    IF score >= 70 THEN
      RETURN { status: 'QUALIFIED', score: score, rewardType: 'M-PESA', value: campaign.baseRewardValue }
    ELSE IF score >= 40 THEN
      RETURN { status: 'QUALIFIED', score: score, rewardType: 'DATA', value: '500MB' }
    ELSE
      RETURN { status: 'PENDING', score: score, rewardType: 'AIRTIME', value: '50 KES' }
*/

export enum InterestLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export const processLeadQualification = (lead: any, campaign: any, existingLeads: any[]) => {
  // Check for duplicates
  const isDuplicate = existingLeads.some(l => l.phone === lead.phone && l.campaignId === campaign.id);
  if (isDuplicate) return { status: 'rejected', score: 0, reason: 'Duplicate submission.' };

  // Contact check
  if (!lead.phone.match(/^(?:254|\+254|0)?(7|1)\d{8}$/)) {
    return { status: 'rejected', score: 0, reason: 'Invalid phone format.' };
  }

  let score = 0;
  let rewardType = 'Airtime';

  switch (lead.interestLevel) {
    case InterestLevel.HIGH:
      score = 85;
      rewardType = 'M-Pesa';
      break;
    case InterestLevel.MEDIUM:
      score = 60;
      rewardType = 'Data Bundle';
      break;
    default:
      score = 35;
      rewardType = 'Airtime';
  }

  // Final status based on score thresholds
  const status = score >= 60 ? 'qualified' : (score >= 30 ? 'pending' : 'rejected');

  return {
    status,
    score,
    rewardType,
    reason: `System evaluated interest level as ${lead.interestLevel}.`
  };
};
