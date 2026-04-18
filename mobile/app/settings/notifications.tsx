import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { Bell, ShieldCheck, Smartphone, ChevronLeft } from 'lucide-react-native';

export default function NotificationsScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const vetoGreen = theme.vetoGreen || '#10B981';

    const [pushEnabled, setPushEnabled] = useState(true);
    const [smsEnabled, setSmsEnabled] = useState(true);
    const [scamAlerts, setScamAlerts] = useState(true);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                    <ChevronLeft size={24} color={theme.textPrimary} />
                </TouchableOpacity>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, flex: 1, textAlign: 'center', marginRight: 40 }}>Notifications</Text>
            </View>
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 60 }}>
                
                <View style={{ marginBottom: 32 }}>
                    <Text style={{ color: theme.textSecondary, fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>General Alerts</Text>
                    
                    <View style={{ backgroundColor: theme.card, borderRadius: 16, borderWidth: 1, borderColor: theme.border, overflow: 'hidden' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: theme.borderLight }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center' }}>
                                    <Bell size={20} color={theme.textPrimary} />
                                </View>
                                <View>
                                    <Text style={{ fontSize: 16, fontWeight: '600', color: theme.textPrimary }}>Push Notifications</Text>
                                    <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}>Payments, requests, general info</Text>
                                </View>
                            </View>
                            <Switch value={pushEnabled} onValueChange={setPushEnabled} trackColor={{ false: theme.border, true: theme.primary }} thumbColor="#FFFFFF" />
                        </View>
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: theme.backgroundSecondary, alignItems: 'center', justifyContent: 'center' }}>
                                    <Smartphone size={20} color={theme.textPrimary} />
                                </View>
                                <View>
                                    <Text style={{ fontSize: 16, fontWeight: '600', color: theme.textPrimary }}>SMS Alerts</Text>
                                    <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}>Offline transaction receipts</Text>
                                </View>
                            </View>
                            <Switch value={smsEnabled} onValueChange={setSmsEnabled} trackColor={{ false: theme.border, true: theme.primary }} thumbColor="#FFFFFF" />
                        </View>
                    </View>
                </View>

                <View style={{ marginBottom: 24 }}>
                    <Text style={{ color: vetoGreen, fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Security Critical</Text>
                    
                    <View style={{ backgroundColor: `${vetoGreen}10`, borderRadius: 16, borderWidth: 1, borderColor: vetoGreen, padding: 16 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, paddingRight: 16 }}>
                                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: vetoGreen, alignItems: 'center', justifyContent: 'center', shadowColor: vetoGreen, shadowOpacity: 0.5, shadowRadius: 10 }}>
                                    <ShieldCheck size={24} color="#000" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.textPrimary }}>Garudpay Fraud Alerts</Text>
                                    <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 4, lineHeight: 18 }}>Immediate push notifications when the AI Escrow Vault locks a suspicious transaction.</Text>
                                </View>
                            </View>
                            <Switch value={scamAlerts} onValueChange={setScamAlerts} trackColor={{ false: theme.border, true: vetoGreen }} thumbColor="#FFFFFF" />
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
