import { View, Text, ScrollView, TouchableOpacity, Animated, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { Database, ChevronLeft, Activity, ShieldAlert, ShieldCheck, ChevronUp, ChevronDown, UserX, X } from 'lucide-react-native';

// Active Radar Dot component
function PulseDot({ color }: { color: string }) {
    const scale = useRef(new Animated.Value(1)).current;
    
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scale, { toValue: 1.5, duration: 800, useNativeDriver: true }),
                Animated.timing(scale, { toValue: 1, duration: 800, useNativeDriver: true })
            ])
        ).start();
    }, []);

    return (
        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: `${color}40`, alignItems: 'center', justifyContent: 'center' }}>
            <Animated.View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: color, transform: [{ scale }] }} />
        </View>
    );
}

export default function VaultTrackerScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const vetoGreen = theme.vetoGreen || '#10B981';

    // Animated State Metrics
    const [globalScanned, setGlobalScanned] = useState(1442204);
    const [networkThreats, setNetworkThreats] = useState(8412);
    const [userScanned, setUserScanned] = useState(14);
    const [userIntercepted, setUserIntercepted] = useState(1);
    
    // UI Toggles
    const [isStreamVisible, setIsStreamVisible] = useState(false); // Hidden by default so it's not scary
    const [showInterceptDetails, setShowInterceptDetails] = useState(false);
    const [selectedNetworkNode, setSelectedNetworkNode] = useState<Log | null>(null);

    // Live Stream Data
    interface Log { id: string; type: 'safe' | 'threat'; time: string; amount: string; location: string }
    const [logs, setLogs] = useState<Log[]>([
        { id: '0x8F9...3A1', type: 'safe', time: 'Just now', amount: '₹140', location: 'Mumbai Node' },
        { id: '0x2C4...9B2', type: 'threat', time: '2s ago', amount: '₹45,000', location: 'Delhi Node' },
        { id: '0x99A...1E4', type: 'safe', time: '5s ago', amount: '₹1,200', location: 'Bangalore Node' },
    ]);

    // Animate the numbers and stream automatically
    useEffect(() => {
        const interval = setInterval(() => {
            // 1. Increment total scanned
            const newScanCount = Math.floor(Math.random() * 8) + 1;
            setGlobalScanned(prev => prev + newScanCount);
            
            // 2. Sometimes increment threats
            const isThreat = Math.random() > 0.85;
            if (isThreat) {
                setNetworkThreats(prev => prev + 1);
            }

            // 3. Add to the live stream
            const newLog: Log = {
                id: `0x${Math.random().toString(16).substring(2, 8).toUpperCase()}...${Math.random().toString(16).substring(2, 5).toUpperCase()}`,
                type: isThreat ? 'threat' : 'safe',
                time: 'Just now',
                amount: `₹${Math.floor(Math.random() * (isThreat ? 50000 : 5000))}`,
                location: ['Mumbai Node', 'Delhi Node', 'Bangalore Node', 'Pune Node', 'Chennai Node'][Math.floor(Math.random() * 5)]
            };

            setLogs(prev => {
                const updated = [newLog, ...prev].map(l => ({ ...l, time: l.time === 'Just now' ? '1s ago' : l.time }));
                return updated.slice(0, 6); // Keep last 6 logs visible
            });

        }, 1800);

        return () => clearInterval(interval);
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                    <ChevronLeft size={24} color={theme.textPrimary} />
                </TouchableOpacity>
                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginRight: 40 }}>
                    <Database size={20} color={vetoGreen} />
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.textPrimary, fontFamily: 'monospace' }}>LIVE ANALYTICS</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
                
                {/* Global Metrics */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <PulseDot color={theme.primary} />
                    <Text style={{ color: theme.textSecondary, fontSize: 13, fontWeight: 'bold', fontFamily: 'monospace' }}>GLOBAL NETWORK STATS</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
                    <View style={{ flex: 1, backgroundColor: `${theme.primary}10`, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.border }}>
                        <Text style={{ color: theme.textSecondary, fontSize: 11, fontFamily: 'monospace', marginBottom: 4 }}>GLOBAL SCANNED</Text>
                        <Text style={{ color: theme.primary, fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace' }}>{globalScanned.toLocaleString()}</Text>
                    </View>
                    <View style={{ flex: 1, backgroundColor: `${theme.danger}10`, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.danger }}>
                        <Text style={{ color: theme.danger, fontSize: 11, fontFamily: 'monospace', marginBottom: 4, fontWeight: 'bold' }}>NETWORK THREATS</Text>
                        <Text style={{ color: theme.danger, fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace' }}>{networkThreats.toLocaleString()}</Text>
                    </View>
                </View>

                {/* User Metrics */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <PulseDot color={vetoGreen} />
                    <Text style={{ color: vetoGreen, fontSize: 13, fontWeight: 'bold', fontFamily: 'monospace' }}>USER (JANSEN DOE) METRICS</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 12, marginBottom: 32 }}>
                    <View style={{ flex: 1, backgroundColor: theme.card, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.border }}>
                        <Text style={{ color: theme.textSecondary, fontSize: 11, fontFamily: 'monospace', marginBottom: 4 }}>MY SCANNED TXs</Text>
                        <Text style={{ color: theme.textPrimary, fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace' }}>{userScanned}</Text>
                    </View>
                    <TouchableOpacity 
                        onPress={() => setShowInterceptDetails(true)}
                        style={{ flex: 1, backgroundColor: `${theme.danger}10`, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.danger, borderStyle: 'dashed' }}
                    >
                        <Text style={{ color: theme.danger, fontSize: 11, fontFamily: 'monospace', marginBottom: 4, fontWeight: 'bold' }}>MY INTERCEPTED (TAP)</Text>
                        <Text style={{ color: theme.danger, fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace' }}>{userIntercepted}</Text>
                    </TouchableOpacity>
                </View>

                {/* Live Activity Stream Toggle */}
                <TouchableOpacity 
                    onPress={() => setIsStreamVisible(!isStreamVisible)} 
                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: theme.backgroundSecondary, borderRadius: 12, borderWidth: 1, borderColor: theme.border, marginBottom: 16 }}
                >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Activity size={18} color={theme.textPrimary} />
                        <Text style={{ fontSize: 15, fontWeight: 'bold', color: theme.textPrimary, fontFamily: 'monospace' }}>LIVE NETWORK STREAM</Text>
                    </View>
                    {isStreamVisible ? <ChevronUp size={20} color={theme.textSecondary} /> : <ChevronDown size={20} color={theme.textSecondary} />}
                </TouchableOpacity>
                
                {isStreamVisible && (
                    <View style={{ gap: 12 }}>
                        {logs.map((log, index) => (
                            <TouchableOpacity 
                                key={`${log.id}-${index}`} 
                                onPress={() => { if (log.type === 'threat') setSelectedNetworkNode(log); }}
                                activeOpacity={log.type === 'threat' ? 0.7 : 1}
                                style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: log.type === 'threat' ? `${theme.danger}15` : theme.card, borderRadius: 12, borderWidth: 1, borderColor: log.type === 'threat' ? theme.danger : theme.borderLight }}
                            >
                                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: log.type === 'threat' ? theme.danger : `${vetoGreen}20`, alignItems: 'center', justifyContent: 'center', marginRight: 16 }}>
                                    {log.type === 'threat' ? <ShieldAlert size={20} color="#FFF" /> : <ShieldCheck size={20} color={vetoGreen} />}
                                </View>
                                <View style={{ flex: 1 }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontFamily: 'monospace', fontSize: 14 }}>{log.id}</Text>
                                        <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontFamily: 'monospace', fontSize: 14 }}>{log.amount}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ color: theme.textSecondary, fontSize: 12, fontFamily: 'monospace' }}>{log.location}</Text>
                                        <Text style={{ color: log.type === 'threat' ? theme.danger : theme.textSecondary, fontSize: 12, fontFamily: 'monospace', fontWeight: 'bold' }}>
                                            {log.type === 'threat' ? 'ESCROWED' : 'CLEAR'} • {log.time}
                                        </Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

            </ScrollView>

            {/* Intercept Details Modal */}
            <Modal
                visible={showInterceptDetails}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowInterceptDetails(false)}
            >
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
                    <View style={{ backgroundColor: theme.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, minHeight: 400 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: `${theme.danger}20`, alignItems: 'center', justifyContent: 'center' }}>
                                    <UserX size={24} color={theme.danger} />
                                </View>
                                <View>
                                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary }}>Flagged Connection</Text>
                                    <Text style={{ fontSize: 14, color: theme.danger, fontWeight: '600' }}>Active Threat Detected</Text>
                                </View>
                            </View>
                            <TouchableOpacity onPress={() => setShowInterceptDetails(false)} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.backgroundSecondary, borderRadius: 16 }}>
                                <Text style={{ fontSize: 16, color: theme.textPrimary, fontWeight: 'bold' }}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.border, marginBottom: 16 }}>
                            <Text style={{ color: theme.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontWeight: 'bold' }}>Account Details</Text>
                            <View style={{ gap: 12 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Name</Text>
                                    <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: 'bold' }}>Rahul Sharma</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>UPI ID</Text>
                                    <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: 'bold', fontFamily: 'monospace' }}>rahul.sharma99@paytm</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Network Trust</Text>
                                    <Text style={{ color: theme.danger, fontSize: 14, fontWeight: 'bold' }}>0% (New Connection)</Text>
                                </View>
                            </View>
                        </View>

                        <View style={{ backgroundColor: `${theme.danger}05`, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: `${theme.danger}30` }}>
                            <Text style={{ color: theme.danger, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontWeight: 'bold' }}>Intercept Summary</Text>
                            <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 22 }}>
                                This user was automatically flagged and blocked by Garudpay's Behavioral Engine due to active remote-desktop coercion patterns detected during the transfer attempt of ₹85,000.
                            </Text>
                        </View>

                        <TouchableOpacity
                            onPress={() => {
                                setLogs(prev => [{
                                    id: '0x1F2...A4C',
                                    type: 'threat',
                                    time: 'Just now',
                                    amount: '₹85,000',
                                    location: 'User Contribution'
                                }, ...prev]);
                                setShowInterceptDetails(false);
                                Alert.alert("Threat Published", "This address is now blacklisted globally across the Garudpay Network.");
                            }}
                            style={{ marginTop: 24, backgroundColor: theme.primary, padding: 16, borderRadius: 16, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 12 }}
                        >
                            <Database size={20} color="#FFF" />
                            <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>Broadcast Threat Globally</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Global Threat Registry Modal */}
            <Modal
                visible={!!selectedNetworkNode}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setSelectedNetworkNode(null)}
            >
                {selectedNetworkNode && (
                    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
                        <View style={{ backgroundColor: theme.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, minHeight: 450 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                    <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: `${theme.danger}20`, alignItems: 'center', justifyContent: 'center' }}>
                                        <Database size={24} color={theme.danger} />
                                    </View>
                                    <View>
                                        <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary }}>Global Threat Registry</Text>
                                        <Text style={{ fontSize: 14, color: theme.danger, fontWeight: '600' }}>Suspected Scammer Node</Text>
                                    </View>
                                </View>
                                <TouchableOpacity onPress={() => setSelectedNetworkNode(null)} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.backgroundSecondary, borderRadius: 16 }}>
                                    <X size={16} color={theme.textPrimary} />
                                </TouchableOpacity>
                            </View>

                            <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.border, marginBottom: 16 }}>
                                <Text style={{ color: theme.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, fontWeight: 'bold' }}>Target Node Details</Text>
                                <View style={{ gap: 12 }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Node ID</Text>
                                        <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: 'bold', fontFamily: 'monospace' }}>{selectedNetworkNode.id}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Location Flag</Text>
                                        <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: 'bold' }}>{selectedNetworkNode.location}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Amount Frozen</Text>
                                        <Text style={{ color: theme.danger, fontSize: 14, fontWeight: 'bold', fontFamily: 'monospace' }}>{selectedNetworkNode.amount}</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={{ backgroundColor: `${vetoGreen}10`, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: `${vetoGreen}40`, marginBottom: 16 }}>
                                <Text style={{ color: vetoGreen, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontWeight: 'bold' }}>Blockchain Verification</Text>
                                <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 22, marginBottom: 8 }}>
                                    This flagged connection has been permanently recorded to the Garudpay distributed ledger.
                                </Text>
                                <Text style={{ color: theme.textPrimary, fontSize: 13, fontWeight: 'bold' }}>
                                    Status: <Text style={{ color: vetoGreen }}>SHARED GLOBALLY</Text> to protect all users.
                                </Text>
                            </View>

                            <View style={{ backgroundColor: `${theme.danger}05`, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: `${theme.danger}30` }}>
                                <Text style={{ color: theme.danger, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontWeight: 'bold' }}>Investigation Status</Text>
                                <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 22 }}>
                                    Funds are permanently frozen in escrow. Active investigation is pending. This receiving address is now globally blacklisted across the Garudpay network.
                                </Text>
                            </View>
                        </View>
                    </View>
                )}
            </Modal>
        </SafeAreaView>
    );
}
