
export interface MpesaResponse {
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  receipt?: string;
  message: string;
}

export const initiateStkPush = async (phoneNumber: string, amount: number): Promise<MpesaResponse> => {
  // Simulate network latency for STK Push initiation
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Validation check
  const isValid = /^(?:254|\+254|0)?(7|1)\d{8}$/.test(phoneNumber);
  if (!isValid) {
    return { status: 'FAILED', message: 'Invalid Safaricom number format.' };
  }

  return { 
    status: 'PENDING', 
    message: 'STK Push sent to your phone. Please enter your M-Pesa PIN.' 
  };
};

export const verifyTransaction = async (): Promise<MpesaResponse> => {
  // Simulate user entering PIN
  await new Promise(resolve => setTimeout(resolve, 5000));
  
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const receipt = 'RK' + Array.from({length: 8}, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  
  return {
    status: 'SUCCESS',
    receipt,
    message: 'Payment verified successfully!'
  };
};
