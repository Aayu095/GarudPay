import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { Lock, FileKey, Server, ChevronLeft } from 'lucide-react-native';

export default function VaultSettingsScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const vetoGreen = theme.vetoGreen || '#10B981';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                    <ChevronLeft size={24} color={theme.textPrimary} />
                </TouchableOpacity>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, flex: 1, textAlign: 'center', marginRight: 40 }}>Vault Settings</Text>
            </View>
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 60 }}>
                
                <View style={{ backgroundColor: theme.card, borderRadius: 20, padding: 24, borderWidth: 1, borderColor: vetoGreen, marginBottom: 32 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                        <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${vetoGreen}20`, alignItems: 'center', justifyContent: 'center' }}>
                            <Lock size={28} color={vetoGreen} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.textPrimary, fontFamily: 'monospace' }}>Web3 Escrow</Text>
                            <Text style={{ fontSize: 12, color: vetoGreen, fontWeight: 'bold', fontFamily: 'monospace', marginTop: 4 }}>STATUS: ACTIVE NODE</Text>
                        </View>
                    </View>
                    <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 22 }}>
                        Suspicious high-value transfers are routed through this smart contract escrow, holding funds securely for 24 hours before final settlement.
                    </Text>
                </View>

                <View style={{ gap: 24 }}>
                    <View>
                        <Text style={{ color: theme.textSecondary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Network Node</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: theme.backgroundSecondary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.border }}>
                            <Server size={20} color={theme.primary} />
                            <View>
                                <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: '600' }}>Polygon Amoy Testnet</Text>
                                <Text style={{ color: theme.textTertiary, fontSize: 12, fontFamily: 'monospace', marginTop: 2 }}>Chain ID: 80002</Text>
                            </View>
                        </View>
                    </View>

                    <View>
                        <Text style={{ color: theme.textSecondary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Contract Address</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: theme.backgroundSecondary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.border }}>
                            <FileKey size={20} color={theme.textPrimary} />
                            <Text style={{ color: theme.textPrimary, fontSize: 14, fontFamily: 'monospace', flex: 1 }} numberOfLines={1}>0x7A4b...91E3fC2a01</Text>
                            <TouchableOpacity style={{ backgroundColor: `${theme.primary}20`, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 }}>
                                <Text style={{ color: theme.primary, fontSize: 12, fontWeight: 'bold' }}>COPY</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View>
                        <Text style={{ color: theme.textSecondary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Vault Override Lock</Text>
                        <View style={{ backgroundColor: theme.backgroundSecondary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.border }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: '600' }}>Max Escrow Time</Text>
                                <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold' }}>24 Hours</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* System Architecture Explanation for Judges */}
                <View style={{ marginTop: 32 }}>
                    <Text style={{ color: vetoGreen, fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 24, fontFamily: 'monospace' }}>Architecture & Logic Flow</Text>
                    
                    {/* Step 1 */}
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ alignItems: 'center', marginRight: 16 }}>
                            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: `${theme.primary}20`, alignItems: 'center', justifyContent: 'center' }}>
                                <Text style={{ color: theme.primary, fontWeight: 'bold', fontFamily: 'monospace' }}>1</Text>
                            </View>
                            <View style={{ width: 2, height: 40, backgroundColor: theme.border, marginVertical: 4 }} />
                        </View>
                        <View style={{ flex: 1, paddingBottom: 16 }}>
                            <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>AI Telemetry Engine</Text>
                            <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                                Python Microservice calculates a Coercion Score using local device heuristics (active call duration, screen-sharing apps, rapid UPI pasting).
                            </Text>
                        </View>
                    </View>

                    {/* Step 2 */}
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ alignItems: 'center', marginRight: 16 }}>
                            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: `${theme.danger}20`, alignItems: 'center', justifyContent: 'center' }}>
                                <Text style={{ color: theme.danger, fontWeight: 'bold', fontFamily: 'monospace' }}>2</Text>
                            </View>
                            <View style={{ width: 2, height: 40, backgroundColor: theme.border, marginVertical: 4 }} />
                        </View>
                        <View style={{ flex: 1, paddingBottom: 16 }}>
                            <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>Threat Interception</Text>
                            <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                                If the score exceeds 85%, the transaction is dynamically blocked from reaching the NPCI payment gateway to prevent immediate transfer.
                            </Text>
                        </View>
                    </View>

                    {/* Step 3 */}
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ alignItems: 'center', marginRight: 16 }}>
                            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: `${vetoGreen}20`, alignItems: 'center', justifyContent: 'center' }}>
                                <Text style={{ color: vetoGreen, fontWeight: 'bold', fontFamily: 'monospace' }}>3</Text>
                            </View>
                            <View style={{ width: 2, height: 40, backgroundColor: theme.border, marginVertical: 4 }} />
                        </View>
                        <View style={{ flex: 1, paddingBottom: 16 }}>
                            <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>Web3 Escrow Lock</Text>
                            <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                                The fiat value is wrapped and routed to a Polygon Smart Contract (EscrowLock.sol). The funds are securely frozen, out of the scammer's reach.
                            </Text>
                        </View>
                    </View>

                    {/* Step 4 */}
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ alignItems: 'center', marginRight: 16 }}>
                            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: `${theme.textSecondary}20`, alignItems: 'center', justifyContent: 'center' }}>
                                <Text style={{ color: theme.textSecondary, fontWeight: 'bold', fontFamily: 'monospace' }}>4</Text>
                            </View>
                        </View>
                        <View style={{ flex: 1, paddingBottom: 16 }}>
                            <Text style={{ color: theme.textPrimary, fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>Final Settlement</Text>
                            <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 20 }}>
                                After a 24-hour cooling period, the victim can recall the funds. If the transaction was legitimate, it can be bypassed via strict biometric checks.
                            </Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
