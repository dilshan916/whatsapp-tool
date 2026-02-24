import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DeletedMessagesScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const handleEnablePermission = () => {
        Alert.alert(
            'Notification Access Required',
            'To capture deleted messages, you need to allow Notification Access in Android settings. This allows the app to read incoming messages before they are deleted.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Open Settings',
                    onPress: () => {
                        if (Platform.OS === 'android') {
                            // In a real app we might use NativeModules or explicitly open settings
                            // using an Intent. For now we just alert.
                            Alert.alert('Redirecting...', 'Android Settings logic would be executed here.');
                        } else {
                            Alert.alert('Not Supported', 'This feature is currently designed for Android devices.');
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.content}>
                <View style={[styles.iconContainer, { backgroundColor: theme.card, shadowColor: theme.text }]}>
                    <MaterialCommunityIcons name="message-text-clock" size={80} color={theme.tint} />
                    <View style={[styles.badge, { backgroundColor: '#FF3B30' }]}>
                        <MaterialCommunityIcons name="delete" size={20} color="#fff" />
                    </View>
                </View>

                <Text style={[styles.title, { color: theme.text }]}>Capture Deleted Messages</Text>
                <Text style={[styles.subtitle, { color: theme.icon }]}>
                    Never miss a message again. When someone deletes a message they sent you, this tool will safely capture and show you what it was.
                </Text>

                <View style={[styles.infoBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
                    <MaterialCommunityIcons name="shield-check" size={24} color={theme.tint} />
                    <Text style={[styles.infoText, { color: theme.text }]}>
                        All messages are securely saved only on your device. We do not transmit your chat data anywhere.
                    </Text>
                </View>
            </View>

            <View style={[styles.footer, { borderTopColor: theme.border }]}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.tint }]}
                    onPress={handleEnablePermission}
                    activeOpacity={0.8}
                >
                    <MaterialCommunityIcons name="bell-ring" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Enable Permission</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
        position: 'relative',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    badge: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        lineHeight: 22,
        textAlign: 'center',
        marginBottom: 32,
        paddingHorizontal: 10,
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        gap: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        lineHeight: 18,
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        gap: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});
