# 📱 React Native iOS Template

A production-ready React Native iOS template with modern architecture, TypeScript, Redux Toolkit, and comprehensive development tools.

## 🚀 Features

### 📋 Core Features
- ✅ **TypeScript** - Full type safety
- ✅ **Redux Toolkit** - State management
- ✅ **React Navigation** - Navigation system
- ✅ **React Query** - Server state management
- ✅ **AsyncStorage** - Local data persistence
- ✅ **React Native Paper** - UI components
- ✅ **Vector Icons** - Icon library
- ✅ **Keychain** - Secure storage
- ✅ **Network Info** - Connection status
- ✅ **Device Info** - Device information

### 🏗️ Architecture
- 📁 **Feature-based folder structure**
- 🔧 **Custom hooks for business logic**
- 🎨 **Reusable UI components**
- 🌐 **API client with interceptors**
- 🔐 **Authentication system**
- 📱 **iOS-optimized design**

### 🛠️ Development Tools
- 🔍 **ESLint** - Code linting
- 💅 **Prettier** - Code formatting
- 🧪 **Jest** - Unit testing
- 📝 **TypeScript** - Type checking
- 🔄 **Hot reloading** - Development experience

## 📦 Installation

### Prerequisites
- Node.js >= 20
- Xcode >= 14
- CocoaPods >= 1.10
- React Native CLI

### Quick Start

1. **Clone the template**
   ```bash
   git clone <your-repo-url> MyApp
   cd MyApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start Metro bundler**
   ```bash
   npm start
   ```

5. **Run iOS app**
   ```bash
   npm run ios
   ```

## 🔧 Development

### Test Credentials (Development Only)
- **Email**: `test@example.com`
- **Password**: `password123`

### Available Scripts

```bash
# Development
npm start              # Start Metro bundler
npm run ios           # Run iOS app
npm run android       # Run Android app

# Code Quality
npm run lint          # Run ESLint
npm run lint:fix      # Fix ESLint issues
npm run type-check    # TypeScript type checking

# Testing
npm test              # Run tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Generate coverage report

# Utilities
npm run clean         # Clean build artifacts
npm run reset-cache   # Reset Metro cache
```

## 📁 Project Structure

```
src/
├── api/              # API configuration and endpoints
├── assets/           # Images, icons, fonts
├── components/       # Reusable UI components
│   ├── common/       # Generic components
│   └── forms/        # Form-specific components
├── constants/        # App constants and configuration
├── hooks/            # Custom React hooks
├── navigation/       # Navigation configuration
├── screens/          # Screen components
├── services/         # Business logic and external services
├── store/            # Redux store and slices
├── styles/           # Global styles and themes
├── types/            # TypeScript type definitions
└── utils/            # Utility functions and helpers
```

## 🎨 Customization

### Colors and Themes
Edit `src/constants/index.ts` to customize your app's color palette:

```typescript
export const COLORS = {
  primary: '#007AFF',     // Your brand color
  secondary: '#5856D6',   // Secondary color
  // ... more colors
};
```

### API Configuration
Update `src/constants/index.ts` for your API:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api.com/api',
  TIMEOUT: 10000,
};
```

## 🔐 Environment Variables

Create `.env` files for different environments:

```bash
# .env.development
API_BASE_URL=http://localhost:3000/api
DEBUG_MODE=true

# .env.production
API_BASE_URL=https://your-production-api.com/api
DEBUG_MODE=false
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run specific test file
npm test -- LoginScreen.test.tsx
```

## 🚀 Deployment

### iOS App Store

1. **Update app configuration**
   ```bash
   # Update version in package.json and ios/Info.plist
   ```

2. **Build release version**
   ```bash
   npx react-native run-ios --configuration Release
   ```

3. **Archive in Xcode**
   - Open `ios/TemplateIOSApp.xcworkspace`
   - Select "Any iOS Device"
   - Product → Archive
   - Upload to App Store Connect

### Using Fastlane (Recommended)

```bash
# Setup Fastlane
cd ios && fastlane init

# Deploy to TestFlight
fastlane beta

# Deploy to App Store
fastlane release
```

## 📚 Libraries Used

### Core Dependencies
- **@reduxjs/toolkit** - State management
- **react-redux** - React Redux bindings
- **@react-navigation/native** - Navigation
- **axios** - HTTP client
- **@tanstack/react-query** - Server state
- **@react-native-async-storage/async-storage** - Local storage
- **react-native-keychain** - Secure storage

### UI & Design
- **react-native-paper** - Material Design components
- **react-native-vector-icons** - Icon library
- **react-native-safe-area-context** - Safe area handling

### Development
- **@typescript-eslint** - TypeScript linting
- **prettier** - Code formatting
- **jest** - Testing framework
- **@testing-library/react-native** - Testing utilities

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have any questions or need help, please:

1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing [GitHub Issues](../../issues)
3. Create a new issue with detailed information

## 🔧 Troubleshooting

### Common Issues

**Metro bundler issues:**
```bash
npm run reset-cache
npm start -- --reset-cache
```

**iOS build issues:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

**TypeScript errors:**
```bash
npm run type-check
```

**Node modules issues:**
```bash
rm -rf node_modules
npm install
```

## 📈 Roadmap

- [ ] Dark mode support
- [ ] Internationalization (i18n)
- [ ] Push notifications
- [ ] Biometric authentication
- [ ] Offline mode support
- [ ] Performance monitoring
- [ ] Crash reporting integration

---

**Happy coding! 🎉**
