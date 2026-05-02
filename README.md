# YipDemoApp
A simple Expo React Native app for managing products, built with modern UI components and file-based routing.

## Features
- Add, view, and remove products
- Product images, price formatting, and date added
- Modern, reusable UI components (Button, Input, Card, etc.)
- Haptic feedback and loading states
- Expo Router & React Navigation
- TypeScript support


## Project Structure
```
app/
  index.tsx                # App entry, navigation setup
  src/screens/             # Home, AddProduct, ProductDetail screens
components/                # Reusable UI components
context/ProductContext.tsx # Global product state (React Context)
assets/                    # Images and other static assets
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the app**
   ```bash
   npx expo start
   ```

3. **Open in your device or simulator**
   - Scan the QR code with Expo Go, or
   - Press `a` for Android, `i` for iOS, or `w` for web

## Scripts
- `npm start` — Start Expo development server
- `npm run reset-project` — Reset to a fresh project state
- `npm run android` — Run on Android emulator/device
- `npm run ios` — Run on iOS simulator/device
- `npm run web` — Run in web browser
- `npm run lint` — Lint the codebase

## Customization
- Edit screens in `app/src/screens/`
- Add or update UI components in `components/`
- Update product logic in `context/ProductContext.tsx`

