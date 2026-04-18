import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { ScanFace, ShieldCheck, CheckCircle } from 'lucide-react-native';

export default function SecurityScreen() {
    const router = useRouter();
    const { createAccount } = useAuth();
    const { theme } = useTheme();
    const vetoGreen = theme.vetoGreen || '#10B981';

    const [mode, setMode] = useState<'select' | 'pin' | 'biometric'>('select');
    const [pin, setPin] = useState('');
    const [scanStatus, setScanStatus] = useState<'scanning' | 'success'>('scanning');

    const handleComplete = async () => {
        await createAccount();
        router.replace('/(tabs)');
    };

    useEffect(() => {
        if (mode === 'pin' && pin.length === 4) {
            setTimeout(handleComplete, 500);
        }
    }, [pin, mode]);

    useEffect(() => {
        if (mode === 'biometric') {
            setTimeout(() => {
                setScanStatus('success');
                setTimeout(handleComplete, 1500);
            }, 2500);
        }
    }, [mode]);

    const renderKeypad = () => {
        const rows = [
            ['1', '2', '3'],
            ['4', '5', '6'],
            ['7', '8', '9'],
            ['', '0', '⌫'],
        ];

        return (
            <View style={{ width: '100%', alignItems: 'center', marginTop: 40 }}>
                {/* Secure Pin Display */}
                <View style={{ flexDirection: 'row', gap: 24, marginBottom: 50 }}>
                    {[0, 1, 2, 3].map((i) => (
                        <View key={i} style={{ 
                            width: 18, height: 18, borderRadius: 9, 
                            backgroundColor: i < pin.length ? theme.primary : theme.border, 
                            borderWidth: 1, borderColor: theme.border
                        }} />
                    ))}
                </View>

                {/* Keypad */}
                {rows.map((row, rowIndex) => (
                    <View key={rowIndex} style={{ flexDirection: 'row', gap: 24, marginBottom: 20 }}>
                        {row.map((key, kIndex) => (
                            <TouchableOpacity
                                key={`${key}-${kIndex}`}
                                style={{ 
                                    width: 76, height: 76, borderRadius: 38, 
                                    backgroundColor: key ? theme.backgroundSecondary : 'transparent', 
                                    alignItems: 'center', justifyContent: 'center',
                                    borderWidth: key ? 1 : 0, borderColor: theme.borderLight 
                                }}
                                onPress={() => {
                                    if (key === '⌫') setPin(p => p.slice(0, -1));
                                    else if (key && pin.length < 4) setPin(p => p + key);
                                }}
                                disabled={!key}
                            >
                                <Text style={{ fontSize: 28, fontWeight: '700', color: theme.textPrimary }}>{key}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                ))}
            </View>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={{ flex: 1, paddingHorizontal: 32, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
                {mode === 'select' && (
                    <>
                        <View style={{ height: 140, width: 140, backgroundColor: theme.backgroundSecondary, borderRadius: 70, alignItems: 'center', justifyContent: 'center', marginBottom: 40, borderWidth: 1, borderColor: theme.border }}>
                            <ShieldCheck size={64} color={theme.primary} />
                        </View>

                        <Text style={{ fontSize: 32, fontWeight: '800', color: theme.textPrimary, textAlign: 'center', marginBottom: 12, letterSpacing: -0.5 }}>Identity Lock</Text>
                        <Text style={{ color: theme.textSecondary, textAlign: 'center', fontSize: 16, lineHeight: 24, marginBottom: 48, paddingHorizontal: 10 }}>Set up your Garudpay authentication for 1-click escrow protection overrides.</Text>
                        
                        <View style={{ width: '100%', gap: 16 }}>
                            <TouchableOpacity style={{ width: '100%', backgroundColor: theme.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center' }} onPress={() => setMode('pin')}>
                                <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 }}>Create 4-Digit PIN</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={{ width: '100%', backgroundColor: theme.backgroundSecondary, borderWidth: 1, borderColor: theme.border, paddingVertical: 18, borderRadius: 16, alignItems: 'center' }} onPress={() => setMode('biometric')}>
                                <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 }}>Enable FaceID</Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}

                {mode === 'pin' && (
                    <>
                        <Text style={{ fontSize: 28, fontWeight: '800', color: theme.textPrimary, marginTop: 40 }}>Set PIN Passcode</Text>
                        <Text style={{ color: theme.textSecondary, marginTop: 12, fontSize: 14 }}>This PIN is required for Escrow Override actions.</Text>
                        {renderKeypad()}
                    </>
                )}

                {mode === 'biometric' && (
                    <View style={{ alignItems: 'center', gap: 32 }}>
                        {scanStatus === 'scanning' ? (
                            <>
                                <View style={{ width: 180, height: 180, borderRadius: 90, borderWidth: 2, borderColor: theme.primary, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.backgroundSecondary }}>
                                    <ScanFace size={80} color={theme.primary} />
                                </View>
                                <ActivityIndicator size="large" color={theme.primary} />
                                <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.textPrimary, letterSpacing: 0.5 }}>Scanning FaceID...</Text>
                            </>
                        ) : (
                            <>
                                <View style={{ width: 180, height: 180, borderRadius: 90, backgroundColor: theme.primary, alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckCircle size={80} color="#FFF" />
                                </View>
                                <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.primary, letterSpacing: 0.5 }}>Biometrics Secured</Text>
                            </>
                        )}
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}
