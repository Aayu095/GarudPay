import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Modal, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { Terminal, Shield, Check, AlertTriangle, Key, Database } from 'lucide-react-native';
import { useTheme } from '../../contexts/ThemeContext';

interface VaultLock {
    id: number;
    recipient: string;
    address: string;
    amount: string;
    unlockTime: number;
    reason: string;
    txHash: string;
}

export default function VaultScreen() {
    const router = useRouter();
    const { theme, themeMode } = useTheme();
    const isDark = themeMode === 'dark';
    const [currentTime, setCurrentTime] = useState(Date.now());
    const [logs, setLogs] = useState<string[]>([]);
    
    const [overrideModalVisible, setOverrideModalVisible] = useState(false);
    const [selectedLockId, setSelectedLockId] = useState<number | null>(null);
    const [chk1, setChk1] = useState(false);
    const [chk2, setChk2] = useState(false);
    const [chk3, setChk3] = useState(false);
    const [overrideLoading, setOverrideLoading] = useState(false);

    const [locks, setLocks] = useState<VaultLock[]>([
        {
            id: 1,
            recipient: 'Rahul Sharma',
            address: 'rahul.sharma@upi',
            amount: '60,000',
            unlockTime: Date.now() + 86400000,
            reason: 'BCD Trigger: Coercive Active Call + Large Value Transfer',
            txHash: '0x8aF7ce23b00p19...9b2C',
        },
    ]);

    useEffect(() => {
        const interval = setInterval(() => setCurrentTime(Date.now()), 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const bootSequence = [
            `> Initiating Garudpay Defender Protocol...`,
            `> Connecting to Web3 EVM Node (Polygon Amoy)...`,
            `> Intercepting Target TxHash: 0x8aF7ce...`,
            `> Deploying Escrow Smart Contract v2.4`,
            `> Funds successfully diverted to Cold Wallet.`,
            `> AI Behavioral Lock Engaged (24h).`
        ];
        
        let i = 0;
        const logInterval = setInterval(() => {
            if (i < bootSequence.length) {
                setLogs(prev => [...prev, bootSequence[i]]);
                i++;
            } else {
                clearInterval(logInterval);
            }
        }, 600);
        return () => clearInterval(logInterval);
    }, []);

    const formatTimeRemaining = (unlockTime: number) => {
        const remaining = Math.max(0, unlockTime - currentTime);
        const hours = Math.floor(remaining / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const handleRecall = (lockId: number) => {
        Alert.alert(
            "Contract Executed",
            "The Escrow Smart Contract has successfully refunded the total amount back to your source bank account. Scam prevented.",
            [{ text: "OK", onPress: () => setLocks(locks.filter((l) => l.id !== lockId)) }]
        );
    };

    const executeOverride = () => {
        setOverrideLoading(true);
        setTimeout(() => {
            setOverrideLoading(false);
            setOverrideModalVisible(false);
            if (selectedLockId) {
                setLocks(locks.filter(l => l.id !== selectedLockId));
            }
            Alert.alert("Funds Released", "You have manually bypassed the AI security. Funds have been sent to the target.");
        }, 1500);
    };

    const vetoGreen = theme.vetoGreen || '#10B981';
    const allChecked = chk1 && chk2 && chk3;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={['top']}>
            <View style={{ flex: 1 }}>
                {/* Header */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                    <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                        <Text style={{ fontSize: 24, color: theme.textPrimary }}>✕</Text>
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Shield size={20} color={vetoGreen} />
                        <Text style={{ fontSize: 18, fontWeight: '700', color: vetoGreen, letterSpacing: 2, fontFamily: 'monospace' }}>SECURE ESCROW</Text>
                    </View>
                    <TouchableOpacity onPress={() => router.push('/vault/tracker')} style={{ width: 40, height: 40, alignItems: 'flex-end', justifyContent: 'center' }}>
                        <Terminal size={24} color={theme.textSecondary} />
                    </TouchableOpacity>
                </View>

                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20 }} showsVerticalScrollIndicator={false}>
                    
                    {/* Deployment Process View */}
                    <View style={{ backgroundColor: theme.card, borderRadius: 16, borderWidth: 1, borderColor: theme.border, marginBottom: 24, padding: 20 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                            {logs.length < 6 ? <ActivityIndicator size="small" color={vetoGreen} /> : <Check size={20} color={vetoGreen} />}
                            <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontSize: 16 }}>Smart Contract Deployment</Text>
                        </View>
                        <View style={{ gap: 12 }}>
                            {logs.map((log, index) => (
                                <View key={index} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                                    <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: `${vetoGreen}20`, alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
                                        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: vetoGreen }} />
                                    </View>
                                    <Text style={{ color: theme.textSecondary, fontSize: 13, flex: 1, lineHeight: 20 }}>{log ? log.replace('> ', '') : ''}</Text>
                                </View>
                            ))}
                            {logs.length < 6 && (
                                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                                    <View style={{ width: 16, height: 16, alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
                                        <ActivityIndicator size={10} color={theme.textTertiary} />
                                    </View>
                                    <Text style={{ color: theme.textTertiary, fontSize: 13, flex: 1, fontStyle: 'italic' }}>Processing next step...</Text>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* Active Locks */}
                    {locks.length > 0 ? (
                        <>
                            <Text style={{ fontSize: 14, fontWeight: '700', color: theme.textSecondary, marginBottom: 16, letterSpacing: 2, fontFamily: 'monospace' }}>
                                ACTIVE LOCKS ({locks.length})
                            </Text>
                            {locks.map((lock) => {
                                const timeRemaining = formatTimeRemaining(lock.unlockTime);
                                const progress = Math.max(0, Math.min(100, ((lock.unlockTime - currentTime) / 86400000) * 100));

                                return (
                                    <View key={lock.id} style={{ backgroundColor: theme.card, borderWidth: 1, borderColor: theme.border, borderRadius: 12, padding: 16, marginBottom: 16 }}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                                            <View>
                                                <Text style={{ color: theme.textTertiary, fontSize: 10, fontFamily: 'monospace', marginBottom: 4 }}>TARGET ADDRESS</Text>
                                                <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold', fontFamily: 'monospace' }}>{lock.recipient}</Text>
                                                <Text style={{ color: theme.textSecondary, fontSize: 12, fontFamily: 'monospace' }}>{lock.address}</Text>
                                            </View>
                                            <View style={{ alignItems: 'flex-end' }}>
                                                <Text style={{ color: '#EF4444', fontSize: 20, fontWeight: 'bold', fontFamily: 'monospace' }}>₹{lock.amount}</Text>
                                                <Text style={{ color: theme.textTertiary, fontSize: 10, fontFamily: 'monospace' }}>SEIZED INR</Text>
                                            </View>
                                        </View>

                                        <View style={{ backgroundColor: isDark ? '#1A1A1A' : theme.backgroundSecondary, padding: 12, borderRadius: 6, marginBottom: 16, borderWidth: 1, borderColor: theme.border }}>
                                            <Text style={{ color: isDark ? '#00ff00' : theme.primary, fontSize: 10, fontFamily: 'monospace', marginBottom: 2 }}>SMART_CONTRACT: {lock.txHash}</Text>
                                            <Text style={{ color: isDark ? '#00ff00' : theme.primary, fontSize: 10, fontFamily: 'monospace', marginBottom: 2 }}>TRIGGER: {lock.reason}</Text>
                                        </View>

                                        {/* Progress bar */}
                                        <View style={{ marginBottom: 24 }}>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                                <Text style={{ color: theme.textSecondary, fontSize: 10, fontFamily: 'monospace' }}>AI LOCK DEGRADATION</Text>
                                                <Text style={{ color: vetoGreen, fontSize: 14, fontWeight: 'bold', fontFamily: 'monospace' }}>{timeRemaining}</Text>
                                            </View>
                                            <View style={{ height: 4, backgroundColor: theme.borderLight, borderRadius: 2, overflow: 'hidden' }}>
                                                <View style={{ width: `${progress}%`, height: '100%', backgroundColor: vetoGreen }} />
                                            </View>
                                        </View>

                                        {/* Actions */}
                                        <View style={{ flexDirection: 'row', gap: 12 }}>
                                            <TouchableOpacity 
                                                style={{ flex: 1, backgroundColor: theme.backgroundSecondary, borderWidth: 1, borderColor: vetoGreen, paddingVertical: 14, borderRadius: 6, alignItems: 'center' }} 
                                                onPress={() => handleRecall(lock.id)}
                                            >
                                                <Text style={{ color: vetoGreen, fontSize: 12, fontWeight: 'bold', fontFamily: 'monospace' }}>{'<RECALL FUNDS>'}</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity 
                                                style={{ flex: 1, backgroundColor: theme.backgroundSecondary, borderWidth: 1, borderColor: '#EF4444', paddingVertical: 14, borderRadius: 6, alignItems: 'center' }}
                                                onPress={() => {
                                                    setSelectedLockId(lock.id);
                                                    setChk1(false); setChk2(false); setChk3(false);
                                                    setOverrideModalVisible(true);
                                                }}
                                            >
                                                <Text style={{ color: '#EF4444', fontSize: 12, fontWeight: 'bold', fontFamily: 'monospace' }}>[OVERRIDE AI]</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                );
                            })}
                        </>
                    ) : (
                        <View style={{ alignItems: 'center', paddingVertical: 60, borderWidth: 1, borderColor: theme.border, borderRadius: 8, borderStyle: 'dashed' }}>
                            <Text style={{ color: theme.textSecondary, fontSize: 24, fontFamily: 'monospace', marginBottom: 8 }}>_NODE_IDLE_</Text>
                            <Text style={{ color: theme.textTertiary, fontSize: 14, fontFamily: 'monospace' }}>0 Active Scams Escrowed.</Text>
                        </View>
                    )}

                    <TouchableOpacity 
                        onPress={() => router.push('/vault/tracker')}
                        style={{ marginTop: 24, backgroundColor: theme.backgroundSecondary, paddingVertical: 16, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: theme.border, flexDirection: 'row', justifyContent: 'center', gap: 12 }}
                    >
                        <Database size={20} color={theme.textPrimary} />
                        <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontFamily: 'monospace', fontSize: 14 }}>ADMIN: LIVE TRACKER NODE</Text>
                    </TouchableOpacity>

                    <View style={{ height: 100 }} />
                </ScrollView>
            </View>

            {/* Checkpoint Override Modal */}
            <Modal
                visible={overrideModalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setOverrideModalVisible(false)}
            >
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                    <View style={{ width: '100%', backgroundColor: theme.card, borderWidth: 1, borderColor: theme.border, borderRadius: 16, padding: 24 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                            <AlertTriangle size={24} color="#EF4444" />
                            <Text style={{ color: '#EF4444', fontSize: 18, fontWeight: 'bold', letterSpacing: 1, fontFamily: 'monospace' }}>CRITICAL OVERRIDE</Text>
                        </View>
                        <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 20, marginBottom: 24 }}>
                            The AI engine has determined this is a 98% probability Authorized Push Payment Scam. You must pass 3 security checkpoints to forcefully un-escrow these funds.
                        </Text>

                        {/* Checkpoints */}
                        <View style={{ gap: 16, marginBottom: 32 }}>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }} onPress={() => setChk1(!chk1)}>
                                <View style={{ width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: chk1 ? vetoGreen : theme.border, backgroundColor: chk1 ? vetoGreen : theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center' }}>
                                    {chk1 && <Check size={16} color="#FFF" />}
                                </View>
                                <Text style={{ flex: 1, color: theme.textPrimary, fontSize: 14, lineHeight: 20 }}>I confirm that I am not currently on a voice call with police, bank officials, or customer support dictating these actions.</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }} onPress={() => setChk2(!chk2)}>
                                <View style={{ width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: chk2 ? vetoGreen : theme.border, backgroundColor: chk2 ? vetoGreen : theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center' }}>
                                    {chk2 && <Check size={16} color="#FFF" />}
                                </View>
                                <Text style={{ flex: 1, color: theme.textPrimary, fontSize: 14, lineHeight: 20 }}>I understand that if I release these funds, Garudpay can no longer protect this capital and it will likely be lost permanently.</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }} onPress={() => setChk3(!chk3)}>
                                <View style={{ width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: chk3 ? vetoGreen : theme.border, backgroundColor: chk3 ? vetoGreen : theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center' }}>
                                    {chk3 && <Check size={16} color="#FFF" />}
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    <Key size={16} color={theme.textSecondary} style={{ marginRight: 8 }} />
                                    <Text style={{ color: theme.textPrimary, fontSize: 14, lineHeight: 20 }}>Authenticate via Garudpay PIN / FaceID</Text>
                                </View>
                            </TouchableOpacity>
                        </View>

                        {/* Modal Actions */}
                        <View style={{ flexDirection: 'row', gap: 12 }}>
                            <TouchableOpacity style={{ flex: 1, paddingVertical: 14, alignItems: 'center', backgroundColor: theme.backgroundSecondary, borderRadius: 8, borderWidth: 1, borderColor: theme.border }} onPress={() => setOverrideModalVisible(false)}>
                                <Text style={{ color: theme.textSecondary, fontWeight: 'bold', fontSize: 14 }}>ABORT OVERRIDE</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={{ flex: 1, paddingVertical: 14, alignItems: 'center', backgroundColor: '#EF4444', borderRadius: 8, opacity: allChecked ? 1 : 0.5 }} 
                                onPress={executeOverride}
                                disabled={!allChecked || overrideLoading}
                            >
                                {overrideLoading ? <ActivityIndicator color="#FFF" /> : <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 14 }}>RELEASE FUNDS</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
