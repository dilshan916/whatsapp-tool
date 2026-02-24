import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ScheduledMessage {
    id: string;
    phone: string;
    message: string;
    date: string;
    time: string;
}

export default function MessageSchedulerScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [schedules, setSchedules] = useState<ScheduledMessage[]>([
        { id: '1', phone: '+1234567890', message: 'Happy Birthday! Have a great one.', date: 'Oct 25', time: '12:00 AM' },
        { id: '2', phone: '+9876543210', message: 'Reminder: Project meeting tomorrow.', date: 'Oct 26', time: '09:00 AM' },
    ]);

    const [isAdding, setIsAdding] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [message, setMessage] = useState('');

    const handleScheduleMessage = () => {
        if (!phoneNumber.trim() || !message.trim()) {
            Alert.alert('Missing Info', 'Please provide both phone number and message.');
            return;
        }

        const newSchedule = {
            id: Date.now().toString(),
            phone: phoneNumber,
            message,
            date: 'Pending',
            time: 'Pending',
        };

        setSchedules([...schedules, newSchedule]);
        setPhoneNumber('');
        setMessage('');
        setIsAdding(false);
    };

    const handleDelete = (id: string) => {
        Alert.alert(
            'Delete Schedule',
            'Are you sure you want to delete this scheduled message?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setSchedules(schedules.filter(item => item.id !== id));
                    }
                }
            ]
        );
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {isAdding ? (
                    <View style={[styles.addCard, { backgroundColor: theme.card, shadowColor: theme.text }]}>
                        <View style={styles.addCardHeader}>
                            <Text style={[styles.addTitle, { color: theme.text }]}>New Schedule</Text>
                            <TouchableOpacity onPress={() => setIsAdding(false)}>
                                <MaterialCommunityIcons name="close" size={24} color={theme.icon} />
                            </TouchableOpacity>
                        </View>

                        <Text style={[styles.label, { color: theme.text }]}>Contact Number</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="+1234567890"
                            placeholderTextColor={theme.icon}
                            keyboardType="phone-pad"
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                        />

                        <Text style={[styles.label, { color: theme.text }]}>Message</Text>
                        <TextInput
                            style={[styles.input, styles.textArea, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="Enter message to schedule..."
                            placeholderTextColor={theme.icon}
                            multiline
                            numberOfLines={4}
                            value={message}
                            onChangeText={setMessage}
                        />

                        <View style={styles.dateTimeContainer}>
                            <View style={styles.dateTimeBox}>
                                <Text style={[styles.label, { color: theme.text }]}>Select Date</Text>
                                <TouchableOpacity style={[styles.pickerButton, { borderColor: theme.border, backgroundColor: theme.background }]}>
                                    <MaterialCommunityIcons name="calendar-month" size={20} color={theme.icon} />
                                    <Text style={[styles.pickerText, { color: theme.text }]}>Pick Date</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.dateTimeBox}>
                                <Text style={[styles.label, { color: theme.text }]}>Select Time</Text>
                                <TouchableOpacity style={[styles.pickerButton, { borderColor: theme.border, backgroundColor: theme.background }]}>
                                    <MaterialCommunityIcons name="clock-outline" size={20} color={theme.icon} />
                                    <Text style={[styles.pickerText, { color: theme.text }]}>Pick Time</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={[styles.saveButton, { backgroundColor: '#25D366' }]}
                            onPress={handleScheduleMessage}
                        >
                            <MaterialCommunityIcons name="clock-check-outline" size={20} color="#fff" />
                            <Text style={styles.saveButtonText}>Schedule Message</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.listContainer}>
                        {schedules.length === 0 ? (
                            <View style={styles.emptyState}>
                                <MaterialCommunityIcons name="calendar-blank-outline" size={60} color={theme.border} />
                                <Text style={[styles.emptyStateText, { color: theme.icon }]}>No messages scheduled yet.</Text>
                            </View>
                        ) : (
                            schedules.map((item) => (
                                <View key={item.id} style={[styles.listItem, { backgroundColor: theme.card, shadowColor: theme.text }]}>
                                    <View style={styles.itemHeader}>
                                        <View style={styles.itemPhoneBox}>
                                            <MaterialCommunityIcons name="account-circle" size={24} color="#075E54" />
                                            <Text style={[styles.itemPhone, { color: theme.text }]}>{item.phone}</Text>
                                        </View>
                                        <TouchableOpacity
                                            style={styles.deleteBtn}
                                            onPress={() => handleDelete(item.id)}
                                        >
                                            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#F44336" />
                                        </TouchableOpacity>
                                    </View>

                                    <Text style={[styles.itemMessage, { color: theme.text }]} numberOfLines={2}>
                                        {item.message}
                                    </Text>

                                    <View style={[styles.scheduleInfo, { borderTopColor: theme.border }]}>
                                        <View style={styles.scheduleBadge}>
                                            <MaterialCommunityIcons name="calendar" size={14} color="#075E54" />
                                            <Text style={[styles.badgeText, { color: theme.text }]}>{item.date}</Text>
                                        </View>
                                        <View style={styles.scheduleBadge}>
                                            <MaterialCommunityIcons name="clock-outline" size={14} color="#075E54" />
                                            <Text style={[styles.badgeText, { color: theme.text }]}>{item.time}</Text>
                                        </View>
                                    </View>
                                </View>
                            ))
                        )}
                    </View>
                )}

            </ScrollView>

            {!isAdding && (
                <TouchableOpacity
                    style={[styles.fab, { backgroundColor: '#25D366' }]}
                    onPress={() => setIsAdding(true)}
                    activeOpacity={0.8}
                >
                    <MaterialCommunityIcons name="plus" size={30} color="#fff" />
                </TouchableOpacity>
            )}
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 80,
    },
    addCard: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 24,
        elevation: 3,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    addCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    addTitle: {
        fontSize: 20,
        fontWeight: '800',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 14,
        marginBottom: 20,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: 'top',
    },
    dateTimeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
        gap: 16,
    },
    dateTimeBox: {
        flex: 1,
    },
    pickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        padding: 14,
        gap: 8,
    },
    pickerText: {
        fontSize: 14,
        fontWeight: '500',
    },
    saveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        gap: 8,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    listContainer: {
        gap: 16,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyStateText: {
        marginTop: 16,
        fontSize: 16,
        fontWeight: '500',
    },
    listItem: {
        padding: 16,
        borderRadius: 16,
        elevation: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    itemPhoneBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    itemPhone: {
        fontSize: 16,
        fontWeight: '700',
    },
    deleteBtn: {
        padding: 4,
    },
    itemMessage: {
        fontSize: 14,
        opacity: 0.8,
        lineHeight: 20,
        marginBottom: 16,
    },
    scheduleInfo: {
        flexDirection: 'row',
        paddingTop: 12,
        borderTopWidth: 1,
        gap: 16,
    },
    scheduleBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#075E5415',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        gap: 6,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    }
});
