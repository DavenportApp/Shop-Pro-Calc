# Android Phone Setup Instructions

## Step 1: Install Expo Go App

**Download Expo Go from Google Play Store:**
- Open Google Play Store on your Android phone
- Search for "Expo Go" 
- Install the app by Expo (it's free)

## Step 2: Connect to Same Network

**Make sure both devices are on the same WiFi:**
- Your computer and Android phone must be on the same WiFi network
- Check your computer's IP: 172.21.35.39 (shown in terminal)

## Step 3: Scan QR Code

**Using Expo Go app:**
1. Open Expo Go app on your phone
2. Tap "Scan QR Code" 
3. Point camera at the QR code in your terminal
4. App should load automatically

## Alternative Methods

**If QR code doesn't work:**

### Method 1: Manual Entry
1. Open Expo Go app
2. Tap "Enter URL manually"
3. Type: `exp://172.21.35.39:8081`
4. Tap "Connect"

### Method 2: Expo Go Web Interface
1. Open browser on phone
2. Go to: `exp://172.21.35.39:8081`
3. This should redirect to Expo Go

### Method 3: Development Build (Advanced)
- In terminal, press `a` to open Android
- This will try to build and install directly

## Troubleshooting

**If still not working:**
- Make sure Expo Go is updated to latest version
- Restart the development server
- Check firewall settings (Windows may block connection)
- Try different WiFi network

**Current Status:**
✅ Server running on: http://localhost:8081
✅ Mobile expo: exp://172.21.35.39:8081
✅ QR Code visible in terminal
🔄 Need Expo Go app installed on Android

## Web Version (Always Works)
- Open browser on any device
- Go to: http://localhost:8081
- Works on phones, tablets, computers