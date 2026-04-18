"""
Garudpay: Behavioral Coercion Detection (BCD) Engine (Simulation)
================================================================

This file represents the backend Python Microservice that analyzes 
telemetry and transaction data to detect Push Payment Fraud/Coercion.

In production, this runs on an independent secure server cluster and 
connects to the Web3 Escrow Contract via an Oracle.
"""

import time

class TelemetryData:
    def __init__(self, active_call_duration, screen_sharing_active, rapid_copy_paste, new_recipient):
        self.active_call_duration = active_call_duration  # in seconds
        self.screen_sharing_active = screen_sharing_active  # boolean
        self.rapid_copy_paste = rapid_copy_paste  # boolean
        self.new_recipient = new_recipient  # boolean

def analyze_transaction_risk(transaction_amount, user_historical_avg, telemetry: TelemetryData):
    """
    Evaluates risk score based on the Garudpay 4-Heuristic Model.
    Returns: 'PASS' or 'ESCROW_LOCK'
    """
    risk_score = 0
    
    print(f"--- Analyzing Transaction: ₹{transaction_amount} ---")

    # Heuristic 1: Active Coercion Voice Call
    # Scammers often stay on the phone to pressure victims
    if telemetry.active_call_duration > 15 * 60: # 15 minutes
        print("[!] Warning: Long active voice call detected (+45 Risk)")
        risk_score += 45
        
    # Heuristic 2: Screen Sharing Tool Active (AnyDesk / TeamViewer)
    if telemetry.screen_sharing_active:
        print("[!] CRITICAL: Remote Screen Sharing Active (+60 Risk)")
        risk_score += 60
        
    # Heuristic 3: Rapid Copy-Paste of VPA
    if telemetry.rapid_copy_paste and telemetry.new_recipient:
        print("[!] Warning: Rushed payment to unknown recipient (+30 Risk)")
        risk_score += 30
        
    # Heuristic 4: Value Spikes vs Historical Average 
    if transaction_amount > (user_historical_avg * 10):
        print("[!] Warning: Highly unusual transaction amount (+40 Risk)")
        risk_score += 40
        
    print(f"Final Coercion Score: {risk_score}%")
    
    if risk_score > 85:
        # High Risk Threshold Exceeded -> Trigger Escrow
        print("-> ACTION: SCAM DETECTED. Executing Smart Contract Escrow Lock.")
        trigger_blockchain_escrow(transaction_amount)
        return "ESCROW_LOCK"
        
    print("-> ACTION: Safe. Proceeding to NPCI Gateway.")
    return "PASS"

def trigger_blockchain_escrow(amount):
    """
    This function interacts with the Web3 node to deploy the funds 
    into a time-locked smart contract instead of the target's bank account.
    (See 2_EscrowSmartContract.sol)
    """
    # web3.eth.contract...lockFunds(target, amount)
    pass

# --- DEMONSTRATION LOGIC FOR JUDGES ---
if __name__ == "__main__":
    print("Simulating a Normal Payment...")
    safe_telemetry = TelemetryData(10, False, False, False)
    analyze_transaction_risk(500, 1000, safe_telemetry)

    print("\nSimulating a Coercion Scam Payment (Rahul Sharma)...")
    scam_telemetry = TelemetryData(2500, False, True, True)
    analyze_transaction_risk(85000, 1000, scam_telemetry)
