# 💬 WhatsApp Toolkit — Ultimate Mobile Productivity Suite for WhatsApp

<div align="center">

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2052%2B-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.76%2B-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://expo.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

### **All-in-One Utility Companion for Enhanced WhatsApp & Business Communication**
*Direct chat without saving contacts, deleted messages viewer, media storage cleaner, message scheduler, text repeater, and aesthetic font designer.*

</div>

---

## 🌟 Overview

**WhatsApp Toolkit (whatsapp-tool)** is a full-featured mobile productivity application built with **React Native**, **Expo SDK**, and **TypeScript**.

Designed to eliminate everyday messaging frictions, this toolkit consolidates six essential WhatsApp enhancement utilities into a single, intuitive interface with tactile haptic feedback and clean bottom-tab navigation.

---

## ✨ 6-in-1 Utility Suite

### ⚡ 1. Direct Chat (No Contact Saving)
* Instantly launch an official WhatsApp or WhatsApp Business chat without polluting your phone's address book with temporary contacts.
* Automatic international country code detection, dial prefix parsing, and pre-filled message support.

### 🔔 2. Deleted Messages Viewer
* Monitor and review incoming message notification logs to catch retracted or deleted messages before they vanish.

### 🧹 3. WhatsApp Media Cleaner
* Scan and categorize device WhatsApp media storage (images, voice notes, video clips, and document caches).
* Identify duplicate files and clean gigabytes of redundant media with a single tap.

### ⏰ 4. Message Scheduler
* Plan, compose, and organize time-sensitive messages, birthday greetings, and business follow-ups in advance with timely reminder triggers.

### 🔁 5. Rapid Text Repeater
* Multiply any word, phrase, or emoji sequence up to 10,000 times with customizable line breaks and instant one-tap clipboard copy.

### ✨ 6. Stylish & Aesthetic Font Generator
* Convert plain text into dozens of eye-catching Unicode font styles (cursive, gothic, bold serif, bubble text, upside down) for WhatsApp bios, statuses, and chats.

---

## 🏗️ Project Structure

```
whatsapp-tool/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx              # Dashboard / Hub overview
│   │   ├── direct-chat.tsx        # Direct messaging launcher
│   │   ├── deleted-messages.tsx   # Notification log recovery
│   │   ├── whatsapp-cleaner.tsx   # Cache & media cleanup tool
│   │   ├── message-scheduler.tsx  # Timed reminder scheduler
│   │   ├── repeater.tsx           # Multi-line text multiplier
│   │   └── stylish-text.tsx       # Unicode stylized font converter
│   ├── _layout.tsx                # App root layout & theme providers
│   └── modal.tsx                  # Utility dialogs & settings
├── components/                    # Reusable UI cards, buttons & headers
├── constants/                     # Theme colors & country codes
└── hooks/                         # Haptics, clipboard, & storage hooks
```

---

## 🚀 Getting Started

### 1. Prerequisites
* **Node.js**: `18.x` or higher installed.
* **Smartphone**: Android or iOS device with the **Expo Go** app installed.

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/dilshan916/whatsapp-tool.git
cd whatsapp-tool

# Install dependencies
npm install
```

### 3. Running in Development

```bash
# Start the Expo development server
npx expo start
```

* **Android**: Open the **Expo Go** app and scan the QR code displayed in the terminal.
* **iOS**: Scan the QR code using your device camera.

---

## 📦 Building Standalone Mobile App (Android APK)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login and build preview APK
eas login
eas build -p android --profile preview
```

---

## 📄 License & Credits

This project is licensed under the **MIT License**.

### Developed & Maintained by
* **Dilshan Chandrarathne** ([@dilshan916](https://github.com/dilshan916))
