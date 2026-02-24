import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import * as FileSystem from 'expo-file-system';

interface StorageCategory {
    id: string;
    name: string;
    icon: string;
    size: number;
    sizeDisplay: string;
    color: string;
    paths: string[];
}

export default function WhatsAppCleanerScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [isScanning, setIsScanning] = useState(false);
    const [categories, setCategories] = useState<StorageCategory[]>([
        { id: '1', name: 'Images', icon: 'image-outline', size: 0, sizeDisplay: '0 MB', color: '#4CAF50', paths: ['WhatsApp Images', 'WhatsApp Images/Sent'] },
        { id: '2', name: 'Videos', icon: 'video-outline', size: 0, sizeDisplay: '0 MB', color: '#F44336', paths: ['WhatsApp Video', 'WhatsApp Video/Sent'] },
        { id: '3', name: 'Voice Notes', icon: 'microphone-outline', size: 0, sizeDisplay: '0 MB', color: '#FF9800', paths: ['WhatsApp Voice Notes'] },
    ]);

    const [totalSize, setTotalSize] = useState('0 MB');

    // Note: proper external storage access on Android requires SAF/Scoped Storage native modules. 
    // Usually FileSystem.documentDirectory relies on internal scopes, here we format purely for mocked paths matching the WA spec
    const BASE_WHATSAPP_PATH = Platform.OS === 'android' ? 'file:///storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/' : '';

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 MB';
        const k = 1024;
        const dm = 2;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };

    const calculateFolderSize = async (relPaths: string[]): Promise<number> => {
        let totalBytes = 0;
        if (!BASE_WHATSAPP_PATH) return 0;

        for (const relPath of relPaths) {
            const fullPath = BASE_WHATSAPP_PATH + relPath;
            try {
                const dirInfo = await FileSystem.getInfoAsync(fullPath);
                if (dirInfo.exists && dirInfo.isDirectory) {
                    const files = await FileSystem.readDirectoryAsync(fullPath);
                    for (const file of files) {
                        const fileInfo = await FileSystem.getInfoAsync(fullPath + '/' + file);
                        if (fileInfo.exists && !fileInfo.isDirectory && fileInfo.size) {
                            totalBytes += fileInfo.size;
                        }
                    }
                }
            } catch (error) {
                console.log(`Error reading ${fullPath}:`, error);
            }
        }
        return totalBytes;
    };

    const handleScan = async () => {
        setIsScanning(true);

        if (Platform.OS !== 'android') {
            Alert.alert('Not Supported', 'This feature is currently only compatible with Android file systems.');
            setIsScanning(false);
            return;
        }

        try {
            let totalAppBytes = 0;
            const updatedCategories = await Promise.all(categories.map(async (cat) => {
                const sizeBytes = await calculateFolderSize(cat.paths);
                totalAppBytes += sizeBytes;
                return {
                    ...cat,
                    size: sizeBytes,
                    sizeDisplay: formatBytes(sizeBytes)
                };
            }));

            setCategories(updatedCategories);
            setTotalSize(formatBytes(totalAppBytes));
        } catch (error) {
            console.error(error);
            Alert.alert('Scan Failed', 'Could not complete the storage scan.');
        } finally {
            setIsScanning(false);
        }
    };

    const cleanFolder = async (relPaths: string[]) => {
        if (!BASE_WHATSAPP_PATH) return;

        for (const relPath of relPaths) {
            const fullPath = BASE_WHATSAPP_PATH + relPath;
            try {
                const dirInfo = await FileSystem.getInfoAsync(fullPath);
                if (dirInfo.exists && dirInfo.isDirectory) {
                    const files = await FileSystem.readDirectoryAsync(fullPath);
                    for (const file of files) {
                        await FileSystem.deleteAsync(fullPath + '/' + file, { idempotent: true });
                    }
                }
            } catch (error) {
                console.log(`Failed to clean ${fullPath}:`, error);
            }
        }
    };

    const handleClean = () => {
        if (totalSize === '0 MB') {
            Alert.alert('Nothing to Clean', 'Please scan first to find cached files.');
            return;
        }

        Alert.alert(
            'Clean Selected Files',
            'Are you sure you want to clean up all tracked WhatsApp media? This will permanently delete images, videos, and voice notes found in the scan.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clean Now',
                    style: 'destructive',
                    onPress: async () => {
                        setIsScanning(true);
                        try {
                            for (const cat of categories) {
                                if (cat.size > 0) {
                                    await cleanFolder(cat.paths);
                                }
                            }

                            // Reset state
                            setCategories(categories.map(c => ({ ...c, size: 0, sizeDisplay: '0 MB' })));
                            setTotalSize('0 MB');
                            Alert.alert('Success', 'Cache cleaned successfully.');
                        } catch {
                            Alert.alert('Error', 'An error occurred during cleanup.');
                        } finally {
                            setIsScanning(false);
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.header}>
                    <View style={[styles.storageCircle, { borderColor: theme.border, backgroundColor: theme.card }]}>
                        {isScanning ? (
                            <ActivityIndicator size="large" color="#25D366" />
                        ) : (
                            <>
                                <Text style={[styles.totalSizeText, { color: theme.text }]}>{totalSize}</Text>
                                <Text style={[styles.totalLabelText, { color: theme.icon }]}>Junk Found</Text>
                            </>
                        )}
                    </View>
                </View>

                <View style={styles.listContainer}>
                    {categories.map((item) => (
                        <View key={item.id} style={[styles.listItem, { backgroundColor: theme.card, shadowColor: theme.text }]}>
                            <View style={[styles.iconBox, { backgroundColor: `${item.color}15` }]}>
                                <MaterialCommunityIcons name={item.icon as any} size={28} color={item.color} />
                            </View>
                            <View style={styles.itemInfo}>
                                <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
                                <Text style={[styles.itemPath, { color: theme.icon }]}>/WhatsApp/Media...</Text>
                            </View>
                            <Text style={[styles.itemSize, { color: theme.text }]}>{item.sizeDisplay}</Text>
                        </View>
                    ))}
                </View>

            </ScrollView>

            <View style={[styles.footer, { borderTopColor: theme.border, backgroundColor: theme.background }]}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.scanButton, { borderColor: '#25D366' }]}
                    onPress={handleScan}
                    activeOpacity={0.8}
                    disabled={isScanning}
                >
                    <MaterialCommunityIcons name="magnify" size={24} color="#25D366" />
                    <Text style={[styles.actionButtonText, { color: '#25D366' }]}>Scan</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.cleanButton, { backgroundColor: '#25D366' }]}
                    onPress={handleClean}
                    activeOpacity={0.8}
                    disabled={isScanning}
                >
                    <MaterialCommunityIcons name="broom" size={24} color="#fff" />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>Clean</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginVertical: 30,
    },
    storageCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 8,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    totalSizeText: {
        fontSize: 32,
        fontWeight: '800',
    },
    totalLabelText: {
        fontSize: 14,
        marginTop: 4,
        fontWeight: '500',
    },
    listContainer: {
        gap: 16,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        elevation: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    itemPath: {
        fontSize: 12,
    },
    itemSize: {
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        padding: 20,
        borderTopWidth: 1,
        gap: 16,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        gap: 8,
        borderWidth: 2,
    },
    scanButton: {
        backgroundColor: 'transparent',
    },
    cleanButton: {
        borderColor: 'transparent',
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: '700',
    }
});
