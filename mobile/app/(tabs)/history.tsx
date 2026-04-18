import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';
import { ArrowDownLeft, ArrowUpRight, Search, Filter, ShieldCheck, Fingerprint, ShieldAlert, X } from 'lucide-react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useUser, Transaction } from '../../contexts/UserContext';

export default function HistoryScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const { transactions } = useUser();
    const vetoGreen = theme.vetoGreen || '#10B981';

    const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={['top']}>
            <View style={{ flex: 1 }}>
                
                {/* Standard Header */}
                <View style={{ paddingHorizontal: 24, paddingTop: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: theme.border, backgroundColor: theme.background }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                        <Text style={{ fontSize: 28, fontWeight: '800', color: theme.textPrimary, letterSpacing: -0.5 }}>Transaction Log</Text>
                        <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.border }}>
                            <ShieldCheck size={24} color={vetoGreen} />
                        </View>
                    </View>
                    
                    {/* Search & Filter */}
                    <View style={{ flexDirection: 'row', gap: 12 }}>
                        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.backgroundSecondary, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: theme.border }}>
                            <Search size={18} color={theme.textTertiary} style={{ marginRight: 8 }} />
                            <TextInput 
                                placeholder="Search by name or ID..."
                                placeholderTextColor={theme.textTertiary}
                                style={{ flex: 1, color: theme.textPrimary, fontSize: 14 }}
                            />
                        </View>
                        <TouchableOpacity 
                            onPress={() => Alert.alert('Filters', 'Filter options are currently bypassed for demo purposes.')}
                            style={{ backgroundColor: theme.backgroundSecondary, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.border }}
                        >
                            <Filter size={20} color={theme.textPrimary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* List */}
                <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 20, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
                    <Text style={{ color: theme.textSecondary, fontWeight: '600', fontSize: 13, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 }}>October 2026</Text>
                    
                    <View style={{ gap: 16 }}>
                        {transactions.map((tx) => (
                            <TouchableOpacity 
                                key={tx.id} 
                                onPress={() => setSelectedTx(tx)}
                                style={{ 
                                    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
                                    backgroundColor: tx.riskScore > 80 ? `${theme.danger}05` : theme.card, 
                                    padding: 16, borderRadius: 16, borderWidth: 1, 
                                    borderColor: tx.riskScore > 80 ? theme.danger : theme.border 
                                }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                                    <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: tx.riskScore > 80 ? theme.danger : theme.backgroundSecondary, borderWidth: 1, borderColor: tx.riskScore > 80 ? theme.danger : theme.borderLight, alignItems: 'center', justifyContent: 'center' }}>
                                        {tx.type === 'received' ? (
                                            <ArrowDownLeft size={24} color={vetoGreen} />
                                        ) : (
                                            <ArrowUpRight size={24} color={tx.riskScore > 80 ? '#FFF' : theme.textSecondary} />
                                        )}
                                    </View>
                                    <View>
                                        <Text style={{ color: tx.riskScore > 80 ? theme.danger : theme.textPrimary, fontWeight: '700', fontSize: 16, marginBottom: 2 }}>
                                            {tx.type === 'received' ? `From: ${tx.from}` : `To: ${tx.to}`}
                                        </Text>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                                            <Text style={{ color: theme.textSecondary, fontSize: 12, fontFamily: 'monospace' }}>{tx.hash || tx.id}</Text>
                                            <Text style={{ color: theme.textTertiary, fontSize: 12 }}>•</Text>
                                            <Text style={{ color: theme.textSecondary, fontSize: 12 }}>{tx.time}</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={{ fontWeight: 'bold', fontSize: 16, color: tx.riskScore > 80 ? theme.danger : (tx.isPositive ? vetoGreen : theme.textPrimary), marginBottom: 2 }}>
                                        {tx.amount}
                                    </Text>
                                    {tx.isPositive ? (
                                        <Text style={{ color: vetoGreen, fontSize: 10, fontWeight: 'bold' }}>VERIFIED</Text>
                                    ) : tx.riskScore > 80 ? (
                                        <Text style={{ color: theme.danger, fontSize: 10, fontWeight: 'bold' }}>ESCROWED</Text>
                                    ) : null}
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>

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

                                {/* USP Focus: Risk Score & Escrow */}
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
            </View>
        </SafeAreaView>
    );
}
