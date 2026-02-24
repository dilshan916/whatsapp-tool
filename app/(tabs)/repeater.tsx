import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Share, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TextRepeaterScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [textToRepeat, setTextToRepeat] = useState('');
    const [repeatCount, setRepeatCount] = useState('5');
    const [addNewline, setAddNewline] = useState(true);
    const [generatedText, setGeneratedText] = useState('');

    const handleGenerate = () => {
        const count = parseInt(repeatCount) || 0;
        if (count > 0 && textToRepeat) {
            if (addNewline) {
                setGeneratedText(Array(count).fill(textToRepeat).join('\n'));
            } else {
                setGeneratedText(Array(count).fill(textToRepeat).join(' '));
            }
        } else {
            setGeneratedText('');
        }
    };

    const handleCopy = async () => {
        if (generatedText) {
            await Clipboard.setStringAsync(generatedText);
        }
    };

    const handleShare = async () => {
        if (generatedText) {
            try {
                await Share.share({
                    message: generatedText,
                });
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.text }]}>
                    <Text style={[styles.title, { color: theme.text }]}>Text Repeater</Text>
                    <Text style={[styles.subtitle, { color: theme.icon }]}>Repeat your text multiple times.</Text>

                    <Text style={[styles.label, { color: theme.text }]}>Text to Repeat</Text>
                    <View style={[styles.inputContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
                        <TextInput
                            style={[styles.input, { color: theme.text }]}
                            placeholder="e.g. I Love You"
                            placeholderTextColor={theme.icon}
                            value={textToRepeat}
                            onChangeText={setTextToRepeat}
                        />
                    </View>

                    <View style={styles.row}>
                        <View style={styles.countColumn}>
                            <Text style={[styles.label, { color: theme.text }]}>Repeat Count</Text>
                            <View style={[styles.inputContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
                                <TextInput
                                    style={[styles.input, { color: theme.text }]}
                                    placeholder="5"
                                    placeholderTextColor={theme.icon}
                                    keyboardType="numeric"
                                    value={repeatCount}
                                    onChangeText={setRepeatCount}
                                    maxLength={5}
                                />
                            </View>
                        </View>

                        <View style={styles.switchColumn}>
                            <Text style={[styles.label, { color: theme.text }]}>New Line</Text>
                            <View style={styles.switchWrapper}>
                                <Switch
                                    trackColor={{ false: theme.border, true: theme.tint }}
                                    thumbColor="#fff"
                                    ios_backgroundColor={theme.border}
                                    onValueChange={setAddNewline}
                                    value={addNewline}
                                />
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: theme.tint, marginBottom: 24 }]}
                        onPress={handleGenerate}
                        activeOpacity={0.8}
                    >
                        <IconSymbol name="chevron.right.2" size={20} color="#fff" />
                        <Text style={styles.buttonText}>Generate</Text>
                    </TouchableOpacity>

                    {generatedText !== '' && (
                        <>
                            <Text style={[styles.label, { color: theme.text }]}>Result</Text>
                            <View style={[styles.inputContainer, styles.resultContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
                                <TextInput
                                    style={[styles.resultArea, { color: theme.text }]}
                                    editable={false}
                                    multiline
                                    value={generatedText}
                                />
                            </View>

                            <View style={styles.actionRow}>
                                <TouchableOpacity
                                    style={[styles.secondaryButton, { backgroundColor: theme.background, borderColor: theme.tint }]}
                                    onPress={handleCopy}
                                    activeOpacity={0.8}
                                >
                                    <IconSymbol name="plus" size={18} color={theme.tint} />
                                    <Text style={[styles.secondaryButtonText, { color: theme.tint }]}>Copy</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.secondaryButton, { backgroundColor: theme.background, borderColor: theme.tint }]}
                                    onPress={handleShare}
                                    activeOpacity={0.8}
                                >
                                    <IconSymbol name="paperplane.fill" size={18} color={theme.tint} />
                                    <Text style={[styles.secondaryButtonText, { color: theme.tint }]}>Share</Text>
                                </TouchableOpacity>
                            </View>
                        </>
                    )}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
    },
    card: {
        borderRadius: 16,
        padding: 24,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        marginBottom: 24,
        lineHeight: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    inputContainer: {
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 20,
        overflow: 'hidden',
    },
    input: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 4,
    },
    countColumn: {
        flex: 1,
    },
    switchColumn: {
        paddingBottom: 20,
        width: 80,
        alignItems: 'center',
    },
    switchWrapper: {
        height: 52,
        justifyContent: 'center',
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
    resultContainer: {
        minHeight: 150,
        marginBottom: 16,
    },
    resultArea: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 14,
        lineHeight: 20,
        textAlignVertical: 'top',
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    secondaryButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 1.5,
        gap: 8,
    },
    secondaryButtonText: {
        fontSize: 14,
        fontWeight: '700',
    },
});
