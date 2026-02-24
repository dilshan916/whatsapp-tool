import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Stack } from 'expo-router';
import React from 'react';

export default function Layout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#075E54', // WhatsApp dark green header
        },
        headerTintColor: '#fff',
        contentStyle: {
          backgroundColor: theme.background,
        }
      }}>
      <Stack.Screen
        name="index"
        options={{
          title: 'WhatsApp Toolkit',
        }}
      />
      <Stack.Screen
        name="direct-chat"
        options={{
          title: 'Direct Chat',
        }}
      />
      <Stack.Screen
        name="repeater"
        options={{
          title: 'Text Repeater',
        }}
      />
      <Stack.Screen
        name="stylish-text"
        options={{
          title: 'Stylish Text',
        }}
      />
      <Stack.Screen
        name="deleted-messages"
        options={{
          title: 'Deleted Messages',
        }}
      />
      <Stack.Screen
        name="whatsapp-cleaner"
        options={{
          title: 'WhatsApp Cleaner',
        }}
      />
      <Stack.Screen
        name="message-scheduler"
        options={{
          title: 'Message Scheduler',
        }}
      />
    </Stack>
  );
}
