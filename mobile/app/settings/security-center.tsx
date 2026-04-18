import { View, Text, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { Shield, ShieldAlert, Activity, Cpu, ChevronLeft } from 'lucide-react-native';

export default function SecurityCenterScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const vetoGreen = theme.vetoGreen || '#10B981';
    
    // Simple pulsing animation for the radar effect
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.2, duration: 1000, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true })
            ])
        ).start();
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                    <ChevronLeft size={24} color={theme.textPrimary} />
                </TouchableOpacity>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, flex: 1, textAlign: 'center', marginRight: 40 }}>Security Center</Text>
            </View>
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 60 }}>
                
                {/* Active Radar Status */}
                <View style={{ alignItems: 'center', marginBottom: 40, marginTop: 20 }}>
                    <Animated.View style={{ 
                        width: 140, height: 140, borderRadius: 70, 
                        backgroundColor: `${vetoGreen}15`, 
                        alignItems: 'center', justifyContent: 'center',
                        transform: [{ scale: pulseAnim }],
                        borderWidth: 1, borderColor: vetoGreen
                    }}>
                        <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: vetoGreen, alignItems: 'center', justifyContent: 'center', shadowColor: vetoGreen, shadowOpacity: 0.8, shadowRadius: 20 }}>
                            <Shield size={48} color="#000" />
                        </View>
                    </Animated.View>
                    <Text style={{ fontSize: 24, fontWeight: '800', color: theme.textPrimary, marginTop: 24 }}>System Secure</Text>
                    <Text style={{ fontSize: 14, color: theme.textSecondary, marginTop: 8, textAlign: 'center', paddingHorizontal: 20 }}>
                        Garudpay Behavioral Coercion Detection is actively protecting your device.
                    </Text>
                </View>

                <View style={{ gap: 16 }}>
                    <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.border }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                            <Activity size={20} color={theme.primary} />
                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary }}>Telemetry Stream</Text>
                        </View>
                        <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                            Voice calls, network state, and clipboard are being securely monitored locally to detect coercion patterns without compromising privacy.
                        </Text>
                    </View>

                    <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: theme.border }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                            <Cpu size={20} color={theme.primary} />
                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary }}>Pattern Recognition Engine</Text>
                        </View>
                        <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                            AI models updated today at 02:45 AM. Currently scanning for 12,408 known financial scam heuristics.
                        </Text>
                    </View>

                    <View style={{ backgroundColor: `${theme.danger}10`, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: `${theme.danger}50`, marginTop: 8 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                            <ShieldAlert size={20} color={theme.danger} />
                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.danger }}>Threat History</Text>
                        </View>
                        <Text style={{ color: theme.textPrimary, fontSize: 14, fontWeight: '600' }}>0 Threats Intercepted this week.</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
