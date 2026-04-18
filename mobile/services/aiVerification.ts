// AI Verification Service for fraud detection

export interface AIVerificationResult {
    riskLevel: 'safe' | 'warning' | 'danger';
    confidence: number; // 0-100
    patterns: string[];
    recommendation: string;
    walletAddress: string;
    amount?: string;
    details: {
        accountAge?: string;
        transactionHistory?: string;
        knownScammer?: boolean;
        suspiciousActivity?: string[];
    };
}

export async function verifyTransaction(
    walletAddress: string,
    amount?: string
): Promise<AIVerificationResult> {
    try {
        // TODO: Replace with actual API call to your AI backend
        // const response = await fetch('YOUR_AI_API_ENDPOINT', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ walletAddress, amount })
        // });
        // return await response.json();

        // Simulated AI verification for now
        return await simulateAIVerification(walletAddress, amount);
    } catch (error) {
        console.error('AI Verification error:', error);
        throw error;
    }
}

// Simulated AI verification (replace with real API call)
async function simulateAIVerification(
    walletAddress: string,
    amount?: string
): Promise<AIVerificationResult> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate different risk scenarios based on address
    const addressLower = walletAddress.toLowerCase();

    // Danger scenario: Fresh account or known scam patterns
    if (addressLower.includes('scam') || addressLower.includes('999')) {
        return {
            riskLevel: 'danger',
            confidence: 95,
            patterns: ['fresh_account', 'coercion_detected', 'high_risk_behavior'],
            recommendation: 'DO NOT PROCEED. This transaction shows multiple fraud indicators.',
            walletAddress,
            amount,
            details: {
                accountAge: '< 24 hours',
                transactionHistory: 'Only 2 transactions',
                knownScammer: false,
                suspiciousActivity: [
                    'Account created less than 24 hours ago',
                    'Behavioral coercion detected',
                    'No legitimate transaction history'
                ]
            }
        };
    }

    // Warning scenario: Some suspicious activity
    if (addressLower.includes('abc') || addressLower.includes('def')) {
        return {
            riskLevel: 'warning',
            confidence: 75,
            patterns: ['unusual_activity', 'low_transaction_history'],
            recommendation: 'PROCEED WITH CAUTION. Verify recipient identity before sending.',
            walletAddress,
            amount,
            details: {
                accountAge: '3 days',
                transactionHistory: '15 transactions',
                knownScammer: false,
                suspiciousActivity: [
                    'Relatively new account',
                    'Limited transaction history',
                    'Unusual transaction patterns detected'
                ]
            }
        };
    }

    // Safe scenario: Established account
    return {
        riskLevel: 'safe',
        confidence: 98,
        patterns: [],
        recommendation: 'Transaction appears safe. Account has good standing.',
        walletAddress,
        amount,
        details: {
            accountAge: '2 years',
            transactionHistory: '1,247 transactions',
            knownScammer: false,
            suspiciousActivity: []
        }
    };
}
