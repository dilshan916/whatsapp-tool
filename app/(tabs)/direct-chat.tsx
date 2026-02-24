import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Linking, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function DirectChatScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const openWhatsApp = () => {
    // Remove all non-numeric characters from the phone number
    let formattedNumber = phoneNumber.replace(/\D/g, '');

    // Automatically remove leading zero and prepend '94' if the number starts with '07'
    if (formattedNumber.startsWith('07')) {
      formattedNumber = '94' + formattedNumber.substring(1);
    }

    // Check if the number is valid (e.g., at least 9 digits long)
    if (formattedNumber.length < 9) {
      Alert.alert('Invalid Number', 'Please enter a valid phone number with at least 9 or 10 digits.');
      return;
    }

    const url = `whatsapp://send?phone=${formattedNumber}&text=${encodeURIComponent(message)}`;

    // For web fallback or if WhatsApp is not installed
    const webUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;

    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        if (Platform.OS === 'web') {
          return Linking.openURL(webUrl);
        }
        Alert.alert('Error', 'WhatsApp is not installed on your device.', [
          { text: 'Use Web', onPress: () => Linking.openURL(webUrl) },
          { text: 'Cancel', style: 'cancel' }
        ]);
      }
    }).catch(err => {
      console.error(err);
      Linking.openURL(webUrl).catch(() => {
        Alert.alert('Error', 'Could not open WhatsApp.');
      });
    });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.text }]}>
          <Text style={[styles.title, { color: theme.text }]}>Direct Chat</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>Send a message without saving the contact.</Text>

          <Text style={[styles.label, { color: theme.text }]}>Phone Number</Text>
          <View style={[styles.inputContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
            <TextInput
              style={[styles.input, { color: theme.text }]}
              placeholder="+1234567890"
              placeholderTextColor={theme.icon}
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>

          <Text style={[styles.label, { color: theme.text }]}>Message (Optional)</Text>
          <View style={[styles.inputContainer, styles.textAreaContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
            <TextInput
              style={[styles.textArea, { color: theme.text }]}
              placeholder="Type your message here..."
              placeholderTextColor={theme.icon}
              multiline
              numberOfLines={4}
              value={message}
              onChangeText={setMessage}
            />
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.tint }]}
            onPress={openWhatsApp}
            activeOpacity={0.8}
          >
            <IconSymbol name="paperplane.fill" size={20} color="#fff" />
            <Text style={styles.buttonText}>Send Message</Text>
          </TouchableOpacity>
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
  textAreaContainer: {
    minHeight: 120,
  },
  textArea: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    height: '100%',
    textAlignVertical: 'top',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
