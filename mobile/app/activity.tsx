import { View, Text, FlatList, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowDownLeft, ArrowUpRight, Coffee, ShoppingBag, Home as HomeIcon, Search, Filter, X, Fingerprint, ShieldAlert } from 'lucide-react-native';
import { useState } from 'react';
import { COLORS, FONT_SIZE, SPACING, SHADOW_MD } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { useUser, Transaction } from '../contexts/UserContext';

export default function ActivityScreen() {
    const router = useRouter();
    const { theme, themeMode } = useTheme();
    const { transactions } = useUser();
    const isDark = themeMode === 'dark';
    const vetoGreen = theme.vetoGreen || '#10B981';

    const [filter, setFilter] = useState<'All' | 'Sent' | 'Received'>('All');
    const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

    const filteredTxs = transactions.filter(tx => {
        if (filter === 'All') return true;
        if (filter === 'Sent') return !tx.isPositive;
        if (filter === 'Received') return tx.isPositive;
        return true;
    });

    const getIcon = (iconName: string) => {
        const iconColor = theme.textSecondary;
        switch (iconName) {
            case 'coffee': return <Coffee size={20} color={iconColor} />;
            case 'deposit': return <ArrowDownLeft size={20} color={COLORS.RISK_SAFE} />;
            case 'shopping': return <ShoppingBag size={20} color={iconColor} />;
            case 'home': return <HomeIcon size={20} color={iconColor} />;
            case 'send': return <ArrowUpRight size={20} color={iconColor} />;
            default: return <ArrowUpRight size={20} color={iconColor} />;
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={['top']}>
            {/* Header */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16 }}>
                <Text style={{ fontSize: 32, fontWeight: 'bold', color: theme.textPrimary }}>Activity</Text>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    <TouchableOpacity
                        style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20, backgroundColor: theme.card }}
                        onPress={() => router.back()}
                    >
                        <X size={24} color={theme.textPrimary} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Filter Tabs */}
            <View style={{ flexDirection: 'row', paddingHorizontal: 24, marginBottom: 16, gap: 12 }}>
                <TouchableOpacity 
                    style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: filter === 'All' ? theme.primary : theme.card }}
                    onPress={() => setFilter('All')}
                >
                    <Text style={{ fontSize: 14, fontWeight: '600', color: filter === 'All' ? '#FFFFFF' : theme.textSecondary }}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: filter === 'Sent' ? theme.primary : theme.card }}
                    onPress={() => setFilter('Sent')}
                >
                    <Text style={{ fontSize: 14, fontWeight: '600', color: filter === 'Sent' ? '#FFFFFF' : theme.textSecondary }}>Sent</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: filter === 'Received' ? theme.primary : theme.card }}
                    onPress={() => setFilter('Received')}
                >
                    <Text style={{ fontSize: 14, fontWeight: '600', color: filter === 'Received' ? '#FFFFFF' : theme.textSecondary }}>Received</Text>
                </TouchableOpacity>
            </View>

            {/* Transaction List */}
            <FlatList
                data={filteredTxs}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        onPress={() => setSelectedTx(item)}
                        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: theme.border }}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
                                {getIcon(item.icon || 'send')}
                            </View>
                            <View>
                                <Text style={{ fontSize: 16, fontWeight: '600', color: theme.textPrimary, marginBottom: 2 }}>{item.to || item.from || 'Transaction'}</Text>
                                <Text style={{ fontSize: 12, color: theme.textSecondary, fontFamily: 'monospace' }}>{item.hash || item.id} • {item.time}</Text>
                            </View>
                        </View>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: item.isPositive ? COLORS.RISK_SAFE : theme.textPrimary }}>
                            {item.amount}
                        </Text>
                    </TouchableOpacity>
                )}
            />

            {/* Detailed Transaction Modal (Showcasing USP) */}
            <Modal
                visible={!!selectedTx}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setSelectedTx(null)}
            >
                {selectedTx && (
                    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
                        <View style={{ backgroundColor: theme.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, minHeight: 450 }}>
                            
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                    <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: selectedTx.riskScore > 80 ? `${theme.danger}20` : `${vetoGreen}20`, alignItems: 'center', justifyContent: 'center' }}>
                                        <Fingerprint size={24} color={selectedTx.riskScore > 80 ? theme.danger : vetoGreen} />
                                    </View>
                                    <View>
                                        <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary }}>Tx Verification</Text>
                                        <Text style={{ fontSize: 14, color: selectedTx.riskScore > 80 ? theme.danger : vetoGreen, fontWeight: '600' }}>Garudpay AI Engine</Text>
                                    </View>
                                </View>
                                <TouchableOpacity onPress={() => setSelectedTx(null)} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.backgroundSecondary, borderRadius: 16 }}>
                                    <X size={16} color={theme.textPrimary} />
                                </TouchableOpacity>
                            </View>

                            <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.border, marginBottom: 16 }}>
                                <Text style={{ color: theme.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16, fontWeight: 'bold' }}>Security Telemetry</Text>
                                
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Target Name</Text>
                                    <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: 'bold' }}>{selectedTx.to || selectedTx.from}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Amount</Text>
                                    <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: '900', fontFamily: 'monospace' }}>{selectedTx.amount}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>AI Coercion Score</Text>
                                    <Text style={{ color: selectedTx.riskScore > 80 ? theme.danger : vetoGreen, fontSize: 14, fontWeight: '900', fontFamily: 'monospace' }}>{selectedTx.riskScore}%</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Escrow Routing</Text>
                                    <View style={{ backgroundColor: selectedTx.riskScore > 80 ? theme.danger : `${vetoGreen}20`, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 }}>
                                        <Text style={{ color: selectedTx.riskScore > 80 ? '#FFF' : vetoGreen, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' }}>{selectedTx.escrow}</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Blockchain Verification Section */}
                            <View style={{ backgroundColor: `${vetoGreen}10`, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: `${vetoGreen}40`, marginBottom: 16 }}>
                                <Text style={{ color: vetoGreen, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, fontWeight: 'bold' }}>Blockchain Verification</Text>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Tx Hash</Text>
                                    <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: 'bold', fontFamily: 'monospace' }}>{selectedTx.hash}</Text>
                                </View>
                                <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                                    This transaction log is permanently verified on the Garudpay distributed ledger.
                                </Text>
                            </View>

                            <View style={{ backgroundColor: selectedTx.riskScore > 80 ? `${theme.danger}05` : `${vetoGreen}05`, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: selectedTx.riskScore > 80 ? `${theme.danger}30` : `${vetoGreen}30` }}>
                                <Text style={{ color: selectedTx.riskScore > 80 ? theme.danger : vetoGreen, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontWeight: 'bold' }}>
                                    {selectedTx.riskScore > 80 ? 'Threat Mitigation Log' : 'AI Clearance Log'}
                                </Text>
                                <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 22 }}>
                                    {selectedTx.details}
                                </Text>
                            </View>

                            {selectedTx.riskScore > 80 && (
                                <TouchableOpacity 
                                    onPress={() => {
                                        setSelectedTx(null);
                                        setTimeout(() => router.push('/vault'), 300);
                                    }}
                                    style={{ marginTop: 24, backgroundColor: theme.danger, padding: 16, borderRadius: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 }}
                                >
                                    <ShieldAlert size={20} color="#FFF" />
                                    <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>Review Escrow Lock</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                )}
            </Modal>
        </SafeAreaView>
    );
}
