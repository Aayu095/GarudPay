import { View, Text, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useUser } from '../../contexts/UserContext';
import { ShieldCheck, ChevronLeft, Check } from 'lucide-react-native';

export default function PersonalInfoScreen() {
    const { theme } = useTheme();
    const router = useRouter();
    const { name, setName, upi, setUpi, phone, setPhone, email, setEmail } = useUser();
    const vetoGreen = theme.vetoGreen || '#10B981';

    const [isEditing, setIsEditing] = useState(false);
    
    // Local state for editing
    const [editName, setEditName] = useState(name);
    const [editUpi, setEditUpi] = useState(upi);
    const [editPhone, setEditPhone] = useState(phone);
    const [editEmail, setEditEmail] = useState(email);

    const handleSave = () => {
        if (!editName.trim() || !editUpi.trim()) {
            Alert.alert("Error", "Name and UPI ID cannot be empty.");
            return;
        }
        
        setName(editName);
        setUpi(editUpi);
        setPhone(editPhone);
        setEmail(editEmail);
        
        setIsEditing(false);
        Alert.alert("Success", "Personal info updated successfully across the garudpay network.");
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                
                <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                    <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center' }}>
                        <ChevronLeft size={24} color={theme.textPrimary} />
                    </TouchableOpacity>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, flex: 1, textAlign: 'center', marginRight: 40 }}>Personal Info</Text>
                </View>

                <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                    
                    {/* Avatar Display */}
                    <View style={{ alignItems: 'center', marginBottom: 32 }}>
                        <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: theme.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                            <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#FFF' }}>{name.charAt(0).toUpperCase()}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, backgroundColor: `${vetoGreen}15`, borderRadius: 16 }}>
                            <ShieldCheck size={16} color={vetoGreen} style={{ marginRight: 6 }} />
                            <Text style={{ color: vetoGreen, fontWeight: '600', fontSize: 12 }}>KYC Verified</Text>
                        </View>
                    </View>

                    {/* Forms */}
                    <View style={{ gap: 24 }}>
                        <View>
                            <Text style={{ color: theme.textSecondary, fontSize: 14, marginBottom: 8, fontWeight: '600' }}>Full Name (As per Bank)</Text>
                            <TextInput 
                                style={{ backgroundColor: isEditing ? theme.background : theme.backgroundSecondary, color: theme.textPrimary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: isEditing ? theme.primary : theme.border, fontSize: 16 }}
                                value={isEditing ? editName : name}
                                onChangeText={setEditName}
                                editable={isEditing}
                            />
                        </View>
                        <View>
                            <Text style={{ color: theme.textSecondary, fontSize: 14, marginBottom: 8, fontWeight: '600' }}>Garudpay UPI ID</Text>
                            <TextInput 
                                style={{ backgroundColor: isEditing ? theme.background : theme.backgroundSecondary, color: theme.textPrimary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: isEditing ? theme.primary : theme.border, fontSize: 16 }}
                                value={isEditing ? editUpi : upi}
                                onChangeText={setEditUpi}
                                editable={isEditing}
                                autoCapitalize="none"
                            />
                        </View>
                        <View>
                            <Text style={{ color: theme.textSecondary, fontSize: 14, marginBottom: 8, fontWeight: '600' }}>Registered Mobile</Text>
                            <TextInput 
                                style={{ backgroundColor: isEditing ? theme.background : theme.backgroundSecondary, color: theme.textPrimary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: isEditing ? theme.primary : theme.border, fontSize: 16 }}
                                value={isEditing ? editPhone : phone}
                                onChangeText={setEditPhone}
                                editable={isEditing}
                                keyboardType="phone-pad"
                            />
                        </View>
                        <View>
                            <Text style={{ color: theme.textSecondary, fontSize: 14, marginBottom: 8, fontWeight: '600' }}>Email Address</Text>
                            <TextInput 
                                style={{ backgroundColor: isEditing ? theme.background : theme.backgroundSecondary, color: theme.textPrimary, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: isEditing ? theme.primary : theme.border, fontSize: 16 }}
                                value={isEditing ? editEmail : email}
                                onChangeText={setEditEmail}
                                editable={isEditing}
                                autoCapitalize="none"
                                keyboardType="email-address"
                            />
                        </View>
                    </View>

                    {/* Action Button */}
                    {!isEditing ? (
                        <TouchableOpacity onPress={() => setIsEditing(true)} style={{ marginTop: 40, padding: 16, backgroundColor: theme.primary, borderRadius: 12, alignItems: 'center' }}>
                            <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>Edit Personal Info</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity onPress={handleSave} style={{ marginTop: 40, padding: 16, backgroundColor: vetoGreen, borderRadius: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
                            <Check size={20} color="#FFF" />
                            <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>Save Changes</Text>
                        </TouchableOpacity>
                    )}

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
