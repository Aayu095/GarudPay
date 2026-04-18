import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { ShieldAlert, TriangleAlert, ShieldCheck, Brain, Lock } from 'lucide-react-native';
import RiskBadge from '../../components/RiskBadge';
import { Colors, Typography, Spacing, Shadows } from '../../constants/theme';
import { useTheme } from '../../contexts/ThemeContext';

export default function ReviewScreen() {
    const router = useRouter();
    const { name, address, amount } = useLocalSearchParams();
    const { theme, themeMode } = useTheme();
    const isDark = themeMode === 'dark';
    const vetoGreen = theme.vetoGreen || '#10B981';

    // PIN State
    const [showPinModal, setShowPinModal] = useState(false);
    const [pin, setPin] = useState('');

    // Simulate risk assessment (in production, this comes from backend)
    const [riskData, setRiskData] = useState<any>(null);
    const [analysisStep, setAnalysisStep] = useState<string>('Analyzing Behavioral Telemetry...');

    useEffect(() => {
        // Step 1: Initialize Analysis UI progression
        const step1 = setTimeout(() => setAnalysisStep('Checking Cross-Device Signals...'), 800);
        const step2 = setTimeout(() => setAnalysisStep('Evaluating Coercion Probability...'), 1600);
        
        // Simulate API call to backend with dramatic delay for Demo
        const finalDelay = setTimeout(() => {
            // DEMO FAKE LOGIC:
            const addrStr = typeof address === 'string' ? address : '';
            const nameStr = typeof name === 'string' ? name : '';
            const numAmount = amount ? parseFloat(typeof amount === 'string' ? amount : amount[0]) : 0;
            
            // Trigger Vault (HIGH risk) if name is "Rahul Sharma", "Scam", or Amount > 50000
            const isScam = nameStr.toLowerCase().includes('rahul sharma') || addrStr.toLowerCase().includes('scam') || numAmount > 50000;
            const isWarning = numAmount > 2000 && !isScam; // Yellow warning for amounts > 2000
            
            const riskLevel = isScam ? 'HIGH' : isWarning ? 'WARNING' : 'LOW';

            if (riskLevel === 'LOW') {
                // Path A: The Normal Transaction - Show the Safe UI and wait for user to click send
                setRiskData({
                    riskLevel: 'LOW',
                    riskScore: 12,
                    patterns: [],
                    explanation: "No coercive or unusual behavioral patterns detected. Secure encrypted tunnel established.",
                    recipientProfile: {
                        txCount: 45,
                        accountAge: 320,
                    },
                    vaultDelay: 0,
                });
                return;
            }

            // Path B: Coercion Scam Scenario
            setRiskData({
                riskLevel: riskLevel,
                riskScore: isScam ? 85 : 65,
                patterns: isScam ? ['ACTIVE_VOICE_CALL (42m)', 'RAPID_COPY_PASTE', 'UNUSUAL_AMOUNT'] : ['NEW_DEVICE_LOGIN', 'UNUSUAL_TIME'],
                explanation: isScam
                    ? "Behavioral coercion detected: You are currently on a 42-minute phone call, you rapidly copy-pasted this new UPI ID, and are attempting to send an unusually large amount. This matches 98% of known authorized push payment fraud patterns."
                    : "Some unusual behavioral patterns detected. Proceed with caution.",
                recipientProfile: {
                    txCount: isScam ? 0 : 15,
                    accountAge: isScam ? 1 : 45,
                },
                vaultDelay: isScam ? 86400 : 0, // 24 hours lock
            });
        }, 2500);

        return () => {
            clearTimeout(step1);
            clearTimeout(step2);
            clearTimeout(finalDelay);
        }
    }, [address, amount, name]);

    if (!riskData) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={['top']}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator size="large" color={theme.primary} />
                    <Text style={{ marginTop: 16, fontSize: 16, color: theme.textSecondary, textAlign: 'center', paddingHorizontal: 40 }}>{analysisStep}</Text>
                    {/* Add a fake tech-y looking scanning grid or something simple */}
                    <Text style={{ marginTop: 8, fontSize: 12, color: theme.primary, fontFamily: 'monospace' }}>BCD Engine Active</Text>
                </View>
            </SafeAreaView>
        );
    }

    const isHighRisk = riskData.riskLevel === 'HIGH'; // Changed from 'danger' to 'HIGH'
    const isMediumRisk = riskData.riskLevel === 'WARNING'; // Changed from 'warning' to 'WARNING'

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={['top']}>
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 32, paddingBottom: 40 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Status Icon */}
                <View style={styles.iconContainer}>
                    <View style={[
                        styles.iconCircle,
                        isHighRisk && styles.iconCircleDanger,
                        isMediumRisk && styles.iconCircleWarning,
                    ]}>
                        {isHighRisk ? (
                            <ShieldAlert size={64} color={Colors.risk.danger} />
                        ) : isMediumRisk ? (
                            <TriangleAlert size={64} color={Colors.risk.caution} />
                        ) : (
                            <ShieldCheck size={64} color={Colors.risk.safe} />
                        )}
                    </View>
                </View>

                {/* Title */}
                <Text style={[
                    styles.title,
                    isHighRisk && styles.titleDanger,
                    isMediumRisk && styles.titleWarning,
                ]}>
                    {isHighRisk ? 'INTERCEPTED' : isMediumRisk ? 'PROCEED WITH CAUTION' : 'Safe to Send'}
                </Text>

                {/* Subtitle */}
                <Text style={[styles.subtitle, isHighRisk && styles.subtitleDanger, !isHighRisk && { color: theme.textSecondary }]}>
                    {isHighRisk
                        ? 'CRITICAL ALERT: FRAUD PATTERN DETECTED.'
                        : isMediumRisk
                            ? 'This transaction shows some warning signs'
                            : 'No risk patterns detected. Transaction will be processed instantly.'}
                </Text>

                {/* Risk Badge */}
                <View style={styles.badgeContainer}>
                    <RiskBadge riskLevel={riskData.riskLevel} riskScore={riskData.riskScore} size="large" />
                </View>

                {/* Transaction Summary */}
                <View style={[styles.detailsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                    <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>Transaction Details</Text>
                    <DetailRow label="Recipient" value={String(name)} />
                    <DetailRow label="Address" value={String(address)} mono />
                    <DetailRow label="Amount" value={`₹${Array.isArray(amount) ? amount[0] : amount}`} />
                    {isHighRisk && (
                        <DetailRow label="Vault Lock" value={`${riskData.vaultDelay / 3600} hour`} />
                    )}
                </View>

                {/* Recipient Profile */}
                <View style={[styles.detailsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                    <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>Recipient Profile</Text>

                    <DetailRow label="Past Transactions" value={riskData.recipientProfile.txCount.toString()} />
                    <DetailRow label="Account Age" value={`${riskData.recipientProfile.accountAge} days`} />
                </View>

                {/* AI Explanation */}
                {riskData.patterns.length > 0 && (
                    <View style={[styles.explanationCard, isHighRisk && styles.explanationCardDanger, { backgroundColor: isDark ? theme.card : (isHighRisk ? Colors.risk.danger + '10' : Colors.light.gray50) }]}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm, gap: 8 }}>
                            <Brain size={20} color={theme.textPrimary} />
                            <Text style={[styles.explanationTitle, { marginBottom: 0, color: theme.textPrimary }]}>AI Analysis</Text>
                        </View>
                        <Text style={[styles.explanationText, { color: theme.textSecondary }]}>{riskData.explanation}</Text>

                        <View style={styles.patternsContainer}>
                            {riskData.patterns.map((pattern: string) => (
                                <View key={pattern} style={styles.patternBadge}>
                                    <Text style={styles.patternText}>{pattern.replace('_', ' ')}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {/* Action Buttons - Now inside ScrollView */}
                <View style={{ marginTop: 32, marginBottom: 20 }}>
                    {isHighRisk ? (
                        <>
                            <TouchableOpacity
                                style={styles.dangerButton}
                                onPress={() => router.push('/vault')}
                            >
                                <Text style={styles.dangerButtonText}>LOCK IN SMART ESCROW VAULT</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={() => router.push('/')}
                            >
                                <Text style={[styles.secondaryButtonText, { color: theme.textSecondary }]}>Cancel Completely</Text>
                            </TouchableOpacity>
                        </>
                    ) : isMediumRisk ? (
                        <>
                            <TouchableOpacity
                                style={[styles.dangerButton, { backgroundColor: Colors.risk.caution }]}
                                onPress={() => {
                                    Alert.alert(
                                        "Warning Bypassed",
                                        "Transaction proceeding. Device heuristics silently logged to Garudpay Learning Engine.",
                                        [{ text: "Proceed", onPress: () => setShowPinModal(true) }]
                                    );
                                }}
                            >
                                <Text style={styles.dangerButtonText}>ACKNOWLEDGE WARNING & SEND</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={() => router.push('/')}
                            >
                                <Text style={[styles.secondaryButtonText, { color: theme.textSecondary }]}>Abort Transaction</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <TouchableOpacity
                            style={styles.successButton}
                            onPress={() => setShowPinModal(true)}
                        >
                            <LinearGradient
                                colors={[Colors.risk.safe, '#059669']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.successGradient}
                            >
                                <Text style={styles.successButtonText}>Send ₹{Array.isArray(amount) ? amount[0] : amount}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>

            {/* UPI PIN Modal */}
            <Modal
                visible={showPinModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => {
                    setShowPinModal(false);
                    setPin('');
                }}
            >
                <KeyboardAvoidingView 
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}
                >
                    <View style={{ backgroundColor: theme.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 32, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: theme.borderLight }}>
                        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: `${theme.primary}15`, alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                            <Lock size={32} color={theme.primary} />
                        </View>
                        <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, marginBottom: 8, textAlign: 'center' }}>Enter UPI PIN</Text>
                        <Text style={{ fontSize: 14, color: theme.textSecondary, textAlign: 'center', marginBottom: 32 }}>
                            Enter your 4-digit secure UPI PIN to authorize this transfer.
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
                                onPress={() => {
                                    setShowPinModal(false);
                                    setPin('');
                                }}
                                style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: theme.backgroundSecondary, alignItems: 'center' }}
                            >
                                <Text style={{ color: theme.textPrimary, fontWeight: 'bold', fontSize: 16 }}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                onPress={() => {
                                    if (pin.length === 4) {
                                        setShowPinModal(false);
                                        setPin('');
                                        router.push({
                                            pathname: '/send/confirmation',
                                            params: { name, address, amount }
                                        });
                                    }
                                }}
                                disabled={pin.length < 4}
                                style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: pin.length === 4 ? theme.primary : theme.backgroundSecondary, alignItems: 'center', opacity: pin.length === 4 ? 1 : 0.5 }}
                            >
                                <Text style={{ color: pin.length === 4 ? '#FFF' : theme.textTertiary, fontWeight: 'bold', fontSize: 16 }}>Submit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </SafeAreaView>
    );
}

function DetailRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
    const { theme } = useTheme();

    return (
        <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>{label}</Text>
            <Text style={[styles.detailValue, { color: theme.textPrimary }, mono && styles.detailValueMono]} numberOfLines={1}>
                {value}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.light.white,
    },
    safeAreaDanger: {
        backgroundColor: '#450a0a', // Deep Red for SafeArea text contrast
    },
    gradientBackground: {
        flex: 1,
    },
    safeAreaWarning: {
        backgroundColor: '#FFFBEB',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: Spacing.xl,
        paddingTop: Spacing['3xl'],
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.risk.safe + '20',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: Colors.light.white,
        ...Shadows.xl,
    },
    iconCircleDanger: {
        backgroundColor: 'rgba(254, 202, 202, 0.1)', // Light red glass
        borderColor: 'rgba(254, 202, 202, 0.3)',
    },
    iconCircleWarning: {
        backgroundColor: Colors.risk.caution + '20',
    },
    iconText: {
        fontSize: 64,
    },
    title: {
        fontSize: Typography.sizes['3xl'],
        fontWeight: Typography.weights.extrabold,
        color: Colors.risk.safe,
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    titleDanger: {
        color: '#FECACA', // Light Red text on Dark Red BG
        fontSize: 32,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    titleWarning: {
        color: Colors.risk.caution,
    },
    subtitle: {
        fontSize: Typography.sizes.base,
        color: Colors.light.gray600,
        textAlign: 'center',
        marginBottom: Spacing.xl,
        lineHeight: 24,
    },
    subtitleDanger: {
        color: '#FCA5A5', // Light red for subtitle
    },
    badgeContainer: {
        alignItems: 'center',
        marginBottom: Spacing['2xl'],
    },
    detailsCard: {
        backgroundColor: Colors.light.white,
        borderRadius: 20,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.light.gray200,
    },
    cardTitle: {
        fontSize: Typography.sizes.base,
        fontWeight: Typography.weights.bold,
        color: Colors.dark[900],
        marginBottom: Spacing.md,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
    },
    detailLabel: {
        fontSize: Typography.sizes.sm,
        color: Colors.light.gray500,
        fontWeight: Typography.weights.medium,
    },
    detailValue: {
        fontSize: Typography.sizes.sm,
        color: Colors.dark[900],
        fontWeight: Typography.weights.semibold,
        flex: 1,
        textAlign: 'right',
        marginLeft: Spacing.md,
    },
    detailValueMono: {
        fontFamily: Typography.fonts.mono,
        fontSize: Typography.sizes.xs,
    },
    explanationCard: {
        backgroundColor: Colors.light.gray50,
        borderRadius: 20,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
    },
    explanationCardDanger: {
        backgroundColor: Colors.risk.danger + '10',
    },
    explanationTitle: {
        fontSize: Typography.sizes.base,
        fontWeight: Typography.weights.bold,
        color: Colors.dark[900],
        marginBottom: Spacing.sm,
    },
    explanationText: {
        fontSize: Typography.sizes.sm,
        color: Colors.dark[700],
        lineHeight: 20,
        marginBottom: Spacing.md,
    },
    patternsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
    },
    patternBadge: {
        backgroundColor: Colors.risk.danger + '20',
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs / 2,
        borderRadius: 8,
    },
    patternText: {
        fontSize: Typography.sizes.xs,
        color: Colors.risk.danger,
        fontWeight: Typography.weights.semibold,
    },
    bottomActions: {
        padding: Spacing.xl,
        backgroundColor: Colors.light.white,
        borderTopWidth: 1,
        borderTopColor: Colors.light.gray200,
    },
    dangerButton: {
        backgroundColor: Colors.risk.danger,
        paddingVertical: Spacing.md,
        borderRadius: 20,
        alignItems: 'center',
        marginBottom: Spacing.sm,
        ...Shadows.lg,
    },
    dangerButtonText: {
        color: Colors.light.white,
        fontSize: Typography.sizes.base,
        fontWeight: Typography.weights.bold,
    },
    secondaryButton: {
        paddingVertical: Spacing.md,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: Colors.light.gray600,
        fontSize: Typography.sizes.base,
        fontWeight: Typography.weights.semibold,
    },
    successButton: {
        borderRadius: 20,
        overflow: 'hidden',
        ...Shadows.md,
    },
    successGradient: {
        paddingVertical: Spacing.md,
        alignItems: 'center',
    },
    successButtonText: {
        color: Colors.light.white,
        fontSize: Typography.sizes.base,
        fontWeight: Typography.weights.bold,
    },
});
