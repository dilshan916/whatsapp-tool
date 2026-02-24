import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const tools = [
        { id: 'direct-chat', title: 'Direct Chat', icon: 'message-text-outline', path: '/direct-chat' },
        { id: 'repeater', title: 'Text Repeater', icon: 'format-list-numbered', path: '/repeater' },
        { id: 'stylish-text', title: 'Fancy Fonts', icon: 'format-font', path: '/stylish-text' },
        { id: 'deleted-messages', title: 'Deleted Msgs', icon: 'delete-restore', path: '/deleted-messages' },
        { id: 'whatsapp-cleaner', title: 'WA Cleaner', icon: 'broom', path: '/whatsapp-cleaner' },
        { id: 'message-scheduler', title: 'Scheduler', icon: 'clock-outline', path: '/message-scheduler' },
    ];

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>Tools & Features</Text>
                <Text style={[styles.headerSubtitle, { color: theme.icon }]}>Select a tool to get started</Text>
            </View>

            <View style={styles.grid}>
                {tools.map((tool) => (
                    <TouchableOpacity
                        key={tool.id}
                        style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.text }]}
                        onPress={() => router.push(tool.path as any)}
                        activeOpacity={0.8}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: '#25D36620' }]}>
                            <MaterialCommunityIcons name={tool.icon as any} size={36} color="#075E54" />
                        </View>
                        <Text style={[styles.cardTitle, { color: theme.text }]}>{tool.title}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flexGrow: 1,
    },
    header: {
        marginBottom: 30,
        marginTop: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 16,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '47%',
        aspectRatio: 1,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    iconContainer: {
        width: 70,
        height: 70,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        textAlign: 'center',
    },
});
