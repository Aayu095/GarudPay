import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Transaction = {
    id: string;
    type: 'sent' | 'received';
    to?: string;
    from?: string;
    amount: string;
    time: string;
    isPositive: boolean;
    riskScore: number;
    escrow: string;
    details: string;
    icon?: string;
    hash?: string;
};

type UserContextType = {
    name: string;
    setName: (val: string) => void;
    upi: string;
    setUpi: (val: string) => void;
    phone: string;
    setPhone: (val: string) => void;
    email: string;
    setEmail: (val: string) => void;
    
    // Financial State
    balance: number;
    transactions: Transaction[];
    addTransaction: (tx: Partial<Transaction>, rawAmount: number) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const DEFAULT_TXS: Transaction[] = [
    { id: 'TX_99A2', type: 'received', from: 'SBI Account', amount: '+ ₹5,000', time: '10:42 AM', isPositive: true, riskScore: 12, escrow: 'Clean', details: 'Self-transfer verified via biometric data.', icon: 'deposit', hash: '0x3A2...9B4' },
    { id: 'TX_88B4', type: 'sent', to: 'Swiggy', amount: '- ₹450', time: '8:50 AM', isPositive: false, riskScore: 5, escrow: 'Bypassed', details: 'Known merchant. Standard AI behavioral clearance.', icon: 'shopping', hash: '0x9E1...4C2' },
    { id: 'TX_77C1', type: 'sent', to: 'Ola Rides', amount: '- ₹249', time: 'Yesterday', isPositive: false, riskScore: 8, escrow: 'Bypassed', details: 'Known merchant. Standard AI behavioral clearance.', icon: 'shopping', hash: '0x7F4...2D8' },
    { id: 'TX_66D9', type: 'sent', to: 'Rahul Sharma', amount: '- ₹2,000', time: 'Yesterday', isPositive: false, riskScore: 92, escrow: 'Intercepted', details: 'High coercion probability. Active phone call during transfer. Routed to Escrow.', icon: 'send', hash: '0x5B9...1F6' },
];

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [name, setNameState] = useState('Aayushi Sharma');
    const [upi, setUpiState] = useState('9482739182@garudpay');
    const [phone, setPhoneState] = useState('+91 94827 39182');
    const [email, setEmailState] = useState('aayushi.s@example.com');

    // Make initial balance slightly higher so it decrements naturally from 84k
    const [balance, setBalanceState] = useState(84230.50);
    const [transactions, setTransactionsState] = useState<Transaction[]>(DEFAULT_TXS);

    useEffect(() => {
        AsyncStorage.getItem('garud_user_name').then(n => { if (n) setNameState(n); });
        AsyncStorage.getItem('garud_user_upi').then(n => { if (n) setUpiState(n); });
        AsyncStorage.getItem('garud_user_phone').then(n => { if (n) setPhoneState(n); });
        AsyncStorage.getItem('garud_user_email').then(n => { if (n) setEmailState(n); });
    }, []);

    const setName = async (v: string) => { setNameState(v); await AsyncStorage.setItem('garud_user_name', v); };
    const setUpi = async (v: string) => { setUpiState(v); await AsyncStorage.setItem('garud_user_upi', v); };
    const setPhone = async (v: string) => { setPhoneState(v); await AsyncStorage.setItem('garud_user_phone', v); };
    const setEmail = async (v: string) => { setEmailState(v); await AsyncStorage.setItem('garud_user_email', v); };

    const addTransaction = (tx: Partial<Transaction>, rawAmount: number) => {
        const newTx = {
            id: `TX_${Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase()}`,
            hash: `0x${Math.random().toString(16).substring(2, 8).toUpperCase()}...${Math.random().toString(16).substring(2, 5).toUpperCase()}`,
            time: 'Just now',
            isPositive: false,
            type: 'sent',
            riskScore: Math.floor(Math.random() * 30), // standard risk unless overridden
            escrow: 'Bypassed',
            details: 'Standard verified transaction.',
            icon: 'send',
            ...tx
        } as Transaction;

        setTransactionsState(prev => [newTx, ...prev]);
        setBalanceState(prev => newTx.isPositive ? prev + rawAmount : prev - rawAmount);
    };

    return (
        <UserContext.Provider value={{ name, setName, upi, setUpi, phone, setPhone, email, setEmail, balance, transactions, addTransaction }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within UserProvider');
    return context;
}
