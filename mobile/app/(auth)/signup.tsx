import { View, Text, TouchableOpacity, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Smartphone, ShieldCheck, Landmark, Building2, ChevronRight } from 'lucide-react-native';

export default function SignupScreen() {
    const router = useRouter();
    const { createAccount } = useAuth();
    const { theme } = useTheme();

    const [step, setStep] = useState(1);
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [linkingStatus, setLinkingStatus] = useState('select'); // select, linking, success
    const [selectedBank, setSelectedBank] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const vetoGreen = theme.vetoGreen || '#10B981';

    const banks = [
        { id: 'sbi', name: 'State Bank of India', subtitle: 'Central Node' },
        { id: 'hdfc', name: 'HDFC Bank', subtitle: 'Primary Node' },
        { id: 'icici', name: 'ICICI Bank', subtitle: 'Secondary Node' }
    ];

    const handleSendOTP = () => {
        if (mobile.length < 10) {
            alert('Please enter a valid 10-digit mobile number');
            return;
        }
        
        Alert.alert(
            "Garudpay Telemetry Request",
            "Garudpay requires OS-level telemetry access to read automated SMS packets and scan your local network for coercive behavioral anomalies.",
            [
                {
                    text: "Grant Access",
                    onPress: () => {
                        setLoading(true);
                        setTimeout(() => {
                            setLoading(false);
                            setStep(2);
                        }, 1200);
                    }
                }
            ]
        );
    };

    const handleVerifyOTP = () => {
        if (otp.length < 4) {
            alert('Please enter the 4-digit OTP');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(3);
        }, 1500);
    };

    const handleSelectBank = (bankName: string) => {
        setSelectedBank(bankName);
        setLinkingStatus('linking');
        setTimeout(() => {
            setLinkingStatus('success');
        }, 2500);
    };

    const handleFinish = async () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            router.push('/(auth)/security');
        }, 500);
    };

    useEffect(() => {
        if (step === 2) {
            const timer = setTimeout(() => {
                setOtp('1234');
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [step]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 32, paddingTop: 40, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
                    
                    {/* Progress Indicator */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 40, gap: 8 }}>
                        {[1, 2, 3].map((s) => (
                            <View key={s} style={{ flex: 1, height: 6, backgroundColor: step >= s ? theme.primary : theme.border, borderRadius: 3 }} />
                        ))}
                    </View>

                    <View style={{ marginBottom: 40 }}>
                        <Text style={{ fontSize: 32, fontWeight: '800', color: theme.textPrimary, marginBottom: 8, letterSpacing: -0.5 }}>
                            {step === 1 ? 'Enter Mobile Number' : step === 2 ? 'Verify Number' : 'Link Bank Account'}
                        </Text>
                        <Text style={{ fontSize: 16, color: theme.textSecondary, lineHeight: 24 }}>
                            {step === 1 ? 'Garudpay uses your mobile number to link directly with your bank via UPI framework.' : 
                             step === 2 ? `We've sent a secure SMS to +91 ${mobile}` : 
                             'Select your primary bank to securely fetch linked accounts.'}
                        </Text>
                    </View>

                    {step === 1 && (
                        <View style={{ gap: 24 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: theme.backgroundSecondary, borderWidth: 1, borderColor: theme.border, borderRadius: 16, paddingHorizontal: 20 }}>
                                <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.textPrimary, marginRight: 12 }}>+91</Text>
                                <View style={{ width: 1, height: 28, backgroundColor: theme.border, marginRight: 16 }} />
                                <TextInput style={{ flex: 1, paddingVertical: 20, fontSize: 20, color: theme.textPrimary, fontWeight: 'bold', letterSpacing: 1 }} placeholder="000 000 0000" placeholderTextColor={theme.textTertiary} value={mobile} onChangeText={setMobile} keyboardType="number-pad" maxLength={10} autoFocus />
                                <Smartphone size={24} color={theme.textSecondary} />
                            </View>
                            
                            <TouchableOpacity style={{ backgroundColor: theme.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center', opacity: loading || mobile.length < 10 ? 0.7 : 1, marginTop: 10 }} onPress={handleSendOTP} disabled={loading || mobile.length < 10}>
                                {loading ? (
                                    <ActivityIndicator color={theme.background} />
                                ) : (
                                    <Text style={{ color: theme.background, fontSize: 18, fontWeight: 'bold' }}>Grant Access & Send OTP</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    )}

                    {step === 2 && (
                        <View style={{ gap: 24 }}>
                            <View>
                                <TextInput style={{ backgroundColor: theme.backgroundSecondary, borderWidth: 1, borderColor: theme.primary, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 24, fontSize: 32, letterSpacing: 16, textAlign: 'center', color: theme.textPrimary, fontWeight: 'bold' }} placeholder="----" placeholderTextColor={theme.textTertiary} value={otp} onChangeText={setOtp} keyboardType="number-pad" maxLength={4} />
                            </View>
                            <TouchableOpacity style={{ backgroundColor: theme.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center', opacity: loading || otp.length < 4 ? 0.7 : 1, marginTop: 10 }} onPress={handleVerifyOTP} disabled={loading || otp.length < 4}>
                                {loading ? (
                                    <ActivityIndicator color={theme.background} />
                                ) : (
                                    <Text style={{ color: theme.background, fontSize: 18, fontWeight: 'bold' }}>Verify via Device SMS</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    )}

                    {step === 3 && (
                        <View style={{ gap: 20 }}>
                            {linkingStatus === 'select' && (
                                <View style={{ gap: 16 }}>
                                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.textSecondary, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>Popular Banks</Text>
                                    {banks.map((bank) => (
                                        <TouchableOpacity key={bank.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 18, backgroundColor: theme.backgroundSecondary, borderRadius: 16, borderWidth: 1, borderColor: theme.border }} onPress={() => handleSelectBank(bank.name)}>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                                                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: theme.borderLight, alignItems: 'center', justifyContent: 'center' }}>
                                                    <Building2 size={24} color={theme.textPrimary} />
                                                </View>
                                                <View>
                                                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary, marginBottom: 4 }}>{bank.name}</Text>
                                                    <Text style={{ fontSize: 13, color: theme.textTertiary }}>{bank.subtitle}</Text>
                                                </View>
                                            </View>
                                            <ChevronRight size={24} color={theme.textTertiary} />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}

                            {linkingStatus === 'linking' && (
                                <View style={{ alignItems: 'center', paddingVertical: 60, gap: 24 }}>
                                    <ActivityIndicator size="large" color={theme.primary} />
                                    <Text style={{ fontSize: 16, color: theme.textSecondary, fontWeight: '600', textAlign: 'center' }}>
                                        Contacting National Payments Corporation...
                                    </Text>
                                </View>
                            )}

                            {linkingStatus === 'success' && (
                                <View style={{ alignItems: 'center', gap: 20, marginTop: 20 }}>
                                    <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: `${vetoGreen}15`, alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                                        <Landmark size={48} color={vetoGreen} />
                                    </View>
                                    <View style={{ width: '100%', backgroundColor: theme.backgroundSecondary, padding: 24, borderRadius: 20, borderWidth: 1, borderColor: theme.border }}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                            <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.textPrimary }}>{selectedBank}</Text>
                                            <ShieldCheck size={28} color={vetoGreen} />
                                        </View>
                                        <Text style={{ fontSize: 16, color: theme.textSecondary, marginBottom: 16 }}>Savings A/c No. XXXX2394</Text>
                                        <View style={{ paddingVertical: 8, paddingHorizontal: 12, backgroundColor: `${vetoGreen}15`, borderRadius: 8, alignSelf: 'flex-start' }}>
                                            <Text style={{ fontSize: 12, color: vetoGreen, fontWeight: 'bold' }}>Verified for UPI</Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity style={{ backgroundColor: theme.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center', width: '100%', marginTop: 24 }} onPress={handleFinish} disabled={loading}>
                                        {loading ? <ActivityIndicator color={theme.background} /> : <Text style={{ color: theme.background, fontSize: 18, fontWeight: 'bold' }}>Proceed to Security</Text>}
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    )}
                    <View style={{ height: 100 }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
