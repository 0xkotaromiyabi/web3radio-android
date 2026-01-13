# Web3 Radio Android

React Native application for Web3 Radio - Decentralized radio broadcasting platform.

## Features

- 🎵 Live radio streaming
- 🪙 Web3 wallet integration (WalletConnect)
- 🎨 NFT Marketplace
- 📰 News & Events
- 📡 Multiple radio stations
- 🔗 Multi-chain support (Base, Solana)

## Prerequisites

- Node.js >= 20
- React Native development environment
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

## Installation

```bash
# Install dependencies
npm install

# For iOS only
cd ios && pod install && cd ..
```

## Running the App

### Android

```bash
npm run android
```

### iOS

```bash
npm run ios
```

### Development Server

```bash
npm start
```

## Configuration

1. **WalletConnect Project ID**: Get your project ID from [WalletConnect Cloud](https://cloud.walletconnect.com) and update `src/config/index.ts`

2. **Smart Contract Addresses**: Update contract addresses in `src/config/index.ts`

3. **API Endpoints**: Configure your backend API URL in `src/config/index.ts`

4. **Radio Stream URLs**: Update stream URLs in `src/screens/StationsScreen.tsx`

## Project Structure

```
src/
├── screens/          # App screens
├── components/       # Reusable components
├── navigation/       # Navigation configuration
├── services/         # Business logic services
├── hooks/           # Custom React hooks
├── contexts/        # React contexts
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
├── config/          # App configuration
└── assets/          # Images, fonts, etc.
```

## Key Services

- **WalletService**: Handles Web3 wallet connections and blockchain interactions
- **AudioStreamService**: Manages radio streaming playback

## Building for Production

### Android

```bash
cd android
./gradlew assembleRelease
```

The APK will be located at: `android/app/build/outputs/apk/release/app-release.apk`

### iOS

```bash
cd ios
xcodebuild -workspace Web3RadioAndroid.xcworkspace -scheme Web3RadioAndroid -configuration Release
```

## Troubleshooting

- **Metro bundler issues**: Clear cache with `npm start -- --reset-cache`
- **Dependency issues**: Delete `node_modules` and run `npm install` again
- **Android build issues**: Clean the build with `cd android && ./gradlew clean`

## License

Private
