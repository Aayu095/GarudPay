import { View, Text, TouchableOpacity, ScrollView, Modal, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { Landmark, Plus, ChevronLeft, ShieldCheck, Check, Smartphone, Loader, Building2, Lock } from 'lucide-react-native';

export default function PaymentMethodsScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const vetoGreen = theme.vetoGreen || '#10B981';

    // State for interactive bank adding flow
    const [addedBanks, setAddedBanks] = useState<any[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [step, setStep] = useState<'list' | 'verifying' | 'success'>('list');
    const [selectedBank, setSelectedBank] = useState<any>(null);

    // State for Check Balance flow
    const [balances, setBalances] = useState<Record<string, string>>({});
    const [checkingBalanceId, setCheckingBalanceId] = useState<string | null>(null);
    const [showPinModal, setShowPinModal] = useState(false);
    const [currentBalanceCheckId, setCurrentBalanceCheckId] = useState<string | null>(null);
    const [pin, setPin] = useState('');

    const bankList = [
        { id: '1', name: 'HDFC Bank', color: '#004C8F', icon: 'HDFC' },
        { id: '2', name: 'ICICI Bank', color: '#F05A28', icon: 'ICICI' },
        { id: '3', name: 'Axis Bank', color: '#861F41', icon: 'Axis' },
        { id: '4', name: 'Punjab National Bank', color: '#A32020', icon: 'PNB' },
        { id: '5', name: 'Bank of Baroda', color: '#F37021', icon: 'BoB' },
    ];

    const startAddBank = () => {
        setStep('list');
        setSelectedBank(null);
        setShowModal(true);
    };

    const handleSelectBank = (bank: any) => {
        setSelectedBank(bank);
        setStep('verifying');
        // Simulate network verification like GPay
        setTimeout(() => {
            setStep('success');
        }, 2500);
    };

    const handleFinishAdd = () => {
        const dummyAccount = Math.floor(1000 + Math.random() * 9000).toString();
        setAddedBanks([{ ...selectedBank, id: `added_${Date.now()}`, account: dummyAccount }, ...addedBanks]);
        setShowModal(false);
    };

    const triggerCheckBalance = (id: string) => {
        setCurrentBalanceCheckId(id);
        setPin('');
        setShowPinModal(true);
    };

    const submitPinForBalance = () => {
        if (pin.length < 4) return;
        
        setShowPinModal(false);
        const checkId = currentBalanceCheckId;
        if (!checkId) return;

        setCheckingBalanceId(checkId);
        
        // Simulate network call
        setTimeout(() => {
            // Generate a random convincing balance or fixed for SBI to match Home screen
            const isPrimary = checkId === 'primary_sbi';
            const balanceAmount = isPrimary ? '84,230.50' : `${Math.floor(2000 + Math.random() * 45000)}.00`;
            
            setBalances(prev => ({
                ...prev,
                [checkId]: `₹ ${balanceAmount}`
            }));
            setCheckingBalanceId(null);
        }, 2000);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                    <ChevronLeft size={24} color={theme.textPrimary} />
                </TouchableOpacity>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, flex: 1, textAlign: 'center', marginRight: 40 }}>Payment Methods</Text>
            </View>
            <ScrollView contentContainerStyle={{ padding: 24 }}>
                
                <Text style={{ color: theme.textSecondary, fontSize: 14, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 'bold' }}>Primary Bank Account</Text>
                
                <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.primary, marginBottom: 24 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: `${theme.primary}15`, alignItems: 'center', justifyContent: 'center' }}>
                                <Landmark size={24} color={theme.primary} />
                            </View>
                            <View>
                                <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary }}>State Bank of India</Text>
                                <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}>Savings •••• 2394</Text>
                            </View>
                        </View>
                        <ShieldCheck size={24} color={vetoGreen} />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ paddingHorizontal: 10, paddingVertical: 4, backgroundColor: `${vetoGreen}15`, borderRadius: 8 }}>
                            <Text style={{ color: vetoGreen, fontSize: 12, fontWeight: 'bold' }}>Active for UPI</Text>
                        </View>
                        
                        {checkingBalanceId === 'primary_sbi' ? (
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                <ActivityIndicator size="small" color={theme.primary} />
                                <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Fetching...</Text>
                            </View>
                        ) : balances['primary_sbi'] ? (
                            <Text style={{ color: theme.textPrimary, fontSize: 18, fontWeight: '900', fontFamily: 'monospace' }}>
                                {balances['primary_sbi']}
                            </Text>
                        ) : (
                            <TouchableOpacity onPress={() => triggerCheckBalance('primary_sbi')}>
                                <Text style={{ color: theme.primary, fontSize: 14, fontWeight: 'bold' }}>Check Balance</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {addedBanks.length > 0 && (
                    <View style={{ marginBottom: 24 }}>
                        <Text style={{ color: theme.textSecondary, fontSize: 14, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 'bold' }}>Additional Accounts</Text>
                        <View style={{ gap: 16 }}>
                            {addedBanks.map((bank) => (
                                <View key={bank.id} style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.border }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center' }}>
                                                <Building2 size={24} color={theme.textPrimary} />
                                            </View>
                                            <View>
                                                <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary }}>{bank.name}</Text>
                                                <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}>Savings •••• {bank.account}</Text>
                                            </View>
                                        </View>
                                        <ShieldCheck size={24} color={theme.textTertiary} />
                                    </View>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <View style={{ paddingHorizontal: 10, paddingVertical: 4, backgroundColor: theme.backgroundSecondary, borderRadius: 8, alignSelf: 'flex-start' }}>
                                            <Text style={{ color: theme.textSecondary, fontSize: 12, fontWeight: 'bold' }}>Added via SMS</Text>
                                        </View>
                                        <View style={{ flex: 1, alignItems: 'flex-end' }}>
                                            {checkingBalanceId === bank.id ? (
                                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                                    <ActivityIndicator size="small" color={theme.primary} />
                                                </View>
                                            ) : balances[bank.id] ? (
                                                <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: '900', fontFamily: 'monospace' }}>
                                                    {balances[bank.id]}
                                                </Text>
                                            ) : (
                                                <TouchableOpacity onPress={() => triggerCheckBalance(bank.id)}>
                                                    <Text style={{ color: theme.primary, fontSize: 14, fontWeight: 'bold' }}>Check Balance</Text>
                                                </TouchableOpacity>
                                            )}
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                <TouchableOpacity onPress={startAddBank} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, backgroundColor: theme.backgroundSecondary, borderRadius: 16, borderWidth: 1, borderColor: theme.border, borderStyle: 'dashed' }}>
                    <Plus size={20} color={theme.textPrimary} />
                    <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontSize: 16 }}>Add New Bank Account</Text>
                </TouchableOpacity>

            </ScrollView>

            {/* UPI PIN Entry Modal */}
            <Modal
                visible={showPinModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowPinModal(false)}
            >
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
                    <View style={{ backgroundColor: theme.card, borderRadius: 24, padding: 32, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: theme.borderLight }}>
                        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: `${theme.primary}15`, alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                            <Lock size={32} color={theme.primary} />
                        </View>
                        <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, marginBottom: 8, textAlign: 'center' }}>Enter UPI PIN</Text>
                        <Text style={{ fontSize: 14, color: theme.textSecondary, textAlign: 'center', marginBottom: 32 }}>
                            Enter your 4-digit secure UPI PIN to check your bank account balance.
                        </Text>
                        
                        <TextInput
                            style={{ 
                                backgroundColor: theme.backgroundSecondary, 
                                color: theme.textPrimary, 
                                fontSize: 32, 
                                fontWeight: 'bold', 
                                letterSpacing: 16, 
                                textAlign: 'center', 
                                borderRadius: 16, 
                                padding: 16, 
                                width: '100%', 
                                marginBottom: 32,
                                borderWidth: 1,
                                borderColor: pin.length === 4 ? vetoGreen : theme.border
                            }}
                            keyboardType="number-pad"
                            secureTextEntry={true}
                            maxLength={4}
                            value={pin}
                            onChangeText={setPin}
                            autoFocus={true}
                        />

                        <View style={{ flexDirection: 'row', gap: 16, width: '100%' }}>
                            <TouchableOpacity 
                                onPress={() => setShowPinModal(false)}
                                style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: theme.backgroundSecondary, alignItems: 'center' }}
                            >
                                <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontSize: 16 }}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                onPress={submitPinForBalance}
                                disabled={pin.length < 4}
                                style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: pin.length === 4 ? theme.primary : theme.backgroundSecondary, alignItems: 'center', opacity: pin.length === 4 ? 1 : 0.5 }}
                            >
                                <Text style={{ color: pin.length === 4 ? '#FFF' : theme.textTertiary, fontWeight: 'bold', fontSize: 16 }}>Submit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* Interactive Bank Linking Modal (Unchanged) */}
            <Modal
                visible={showModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowModal(false)}
            >
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
                    <View style={{ backgroundColor: theme.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, minHeight: 400, maxHeight: '80%' }}>
                        
                        {/* Header */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary }}>
                                {step === 'list' && "Select your Bank"}
                                {step === 'verifying' && "Verifying Mobile Number"}
                                {step === 'success' && "Bank Account Added"}
                            </Text>
                            {step === 'list' && (
                                <TouchableOpacity onPress={() => setShowModal(false)} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.backgroundSecondary, borderRadius: 16 }}>
                                    <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold' }}>✕</Text>
                                </TouchableOpacity>
                            )}
                        </View>

                        {/* Step 1: List Banks */}
                        {step === 'list' && (
                            <ScrollView showsVerticalScrollIndicator={false}>
                                <View style={{ gap: 16 }}>
                                    {bankList.map((bank) => (
                                        <TouchableOpacity 
                                            key={bank.id} 
                                            onPress={() => handleSelectBank(bank)}
                                            style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: theme.card, borderRadius: 16, borderWidth: 1, borderColor: theme.border }}
                                        >
                                            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center', marginRight: 16 }}>
                                                <Building2 size={20} color={theme.textSecondary} />
                                            </View>
                                            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.textPrimary }}>{bank.name}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </ScrollView>
                        )}

                        {/* Step 2: GPay Style Verification */}
                        {step === 'verifying' && (
                            <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 40 }}>
                                <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: `${theme.primary}15`, alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                                    <Smartphone size={32} color={theme.primary} />
                                </View>
                                <ActivityIndicator size="large" color={theme.primary} style={{ marginBottom: 24 }} />
                                <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.textPrimary, marginBottom: 8 }}>Sending SMS to Verify</Text>
                                <Text style={{ fontSize: 14, color: theme.textSecondary, textAlign: 'center', paddingHorizontal: 20 }}>
                                    Connecting securely with {selectedBank?.name} to fetch accounts linked to your mobile number...
                                </Text>
                            </View>
                        )}

                        {/* Step 3: Success Screen */}
                        {step === 'success' && (
                            <View style={{ alignItems: 'center', paddingVertical: 20 }}>
                                <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: `${vetoGreen}20`, alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                                    <ShieldCheck size={40} color={vetoGreen} />
                                </View>
                                <Text style={{ fontSize: 24, fontWeight: 'bold', color: vetoGreen, marginBottom: 16 }}>Link Successful!</Text>
                                
                                <View style={{ backgroundColor: theme.card, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: theme.border, width: '100%', marginBottom: 32 }}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                        <Building2 size={24} color={theme.textPrimary} />
                                        <View>
                                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary }}>{selectedBank?.name}</Text>
                                            <Text style={{ fontSize: 12, color: theme.textSecondary }}>Savings Account fetched successfully.</Text>
                                        </View>
                                    </View>
                                </View>

                                <TouchableOpacity 
                                    onPress={handleFinishAdd}
                                    style={{ width: '100%', backgroundColor: theme.primary, padding: 16, borderRadius: 12, alignItems: 'center' }}
                                >
                                    <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>Done</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
