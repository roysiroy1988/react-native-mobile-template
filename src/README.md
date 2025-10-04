# TemplateIOSApp - Professional React Native iOS Template

A comprehensive, production-ready React Native iOS template with modern architecture, best practices, and essential libraries pre-configured.

## 🏗️ Architecture & Folder Structure

```
src/
├── api/              # API configuration and endpoints
├── assets/           # Static assets (images, icons)
├── components/       # Reusable UI components
│   ├── common/       # Generic components (Button, Input, etc.)
│   └── forms/        # Form-specific components
├── constants/        # App constants and configuration
├── hooks/            # Custom React hooks
├── navigation/       # Navigation configuration
├── screens/          # Screen components
├── services/         # Business logic and services
├── store/            # Redux store and slices
├── styles/           # Global styles and themes
├── types/            # TypeScript type definitions
└── utils/            # Utility functions and helpers
```

## 🚀 Features

### Core Features
- ✅ **TypeScript** - Full type safety
- ✅ **Redux Toolkit** - State management
- ✅ **React Navigation** - Navigation system
- ✅ **React Query** - Data fetching and caching
- ✅ **Axios** - HTTP client with interceptors
- ✅ **AsyncStorage** - Local data persistence
- ✅ **React Native Keychain** - Secure credential storage

### UI & UX
- ✅ **Custom Components** - Button, Input, LoadingSpinner, etc.
- ✅ **Global Styles** - Consistent theming system
- ✅ **Safe Area Context** - Proper handling of device safe areas
- ✅ **Form Validation** - Built-in validation utilities

### Device & Network
- ✅ **Network Status** - Online/offline detection
- ✅ **Device Info** - Device information utilities
- ✅ **iOS Specific Features** - Optimized for iOS

### Developer Experience
- ✅ **ESLint & Prettier** - Code formatting and linting
- ✅ **Custom Hooks** - Reusable logic
- ✅ **Utility Functions** - Helper functions for common tasks
- ✅ **Type Definitions** - Comprehensive TypeScript types

## 📱 Screens

### Authentication Flow
- **LoginScreen** - User authentication with form validation
- **RegisterScreen** - User registration (template)

### Main App Flow
- **HomeScreen** - Dashboard with welcome message and features
- **ProfileScreen** - User profile information
- **SettingsScreen** - App settings and preferences

## 🛠️ Installation & Setup

### Prerequisites
- Node.js >= 20
- iOS development environment (Xcode, iOS Simulator)
- CocoaPods

### Getting Started

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd TemplateIOSApp
   npm install
   ```

2. **Install iOS dependencies:**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start Metro bundler:**
   ```bash
   npm start
   ```

4. **Run on iOS simulator:**
   ```bash
   npm run ios
   ```

## 🔧 Configuration

### API Configuration
Update `src/constants/index.ts` to configure your API endpoints:

```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api' 
    : 'https://your-production-api.com/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};
```

### Theme Configuration
Customize colors, spacing, and typography in `src/constants/index.ts`:

```typescript
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  // ... more colors
};
```

## 📚 Usage Examples

### Using Custom Hooks

```typescript
import { useAuth, useNetworkStatus } from '../hooks';

const MyComponent = () => {
  const { user, login, logout } = useAuth();
  const { isOnline } = useNetworkStatus();
  
  // Your component logic
};
```

### Making API Calls

```typescript
import { authApi } from '../api';

const handleLogin = async (credentials) => {
  try {
    const response = await authApi.login(credentials);
    // Handle success
  } catch (error) {
    // Handle error
  }
};
```

### Using Global Styles

```typescript
import { globalStyles } from '../styles/globalStyles';

const MyComponent = () => (
  <View style={[globalStyles.container, globalStyles.centered]}>
    <Text style={[globalStyles.textLG, globalStyles.textBold]}>
      Hello World
    </Text>
  </View>
);
```

## 🧪 Available Scripts

```bash
npm start          # Start Metro bundler
npm run ios        # Run on iOS simulator
npm run android    # Run on Android (if configured)
npm run lint       # Run ESLint
npm test           # Run tests
```

## 📦 Key Dependencies

### Core
- `react` - React library
- `react-native` - React Native framework
- `typescript` - TypeScript support

### Navigation
- `@react-navigation/native` - Navigation library
- `@react-navigation/native-stack` - Stack navigator
- `@react-navigation/bottom-tabs` - Tab navigator

### State Management
- `@reduxjs/toolkit` - Redux state management
- `react-redux` - React Redux bindings
- `@tanstack/react-query` - Data fetching and caching

### UI & Styling
- `react-native-safe-area-context` - Safe area handling
- `react-native-vector-icons` - Icon library
- `react-native-elements` - UI components
- `react-native-paper` - Material Design components

### Storage & Security
- `@react-native-async-storage/async-storage` - Local storage
- `react-native-keychain` - Secure credential storage

### Network & Device
- `axios` - HTTP client
- `@react-native-community/netinfo` - Network status
- `react-native-device-info` - Device information

## 🏷️ TypeScript Support

This template is fully typed with TypeScript. Key type definitions include:

- `User` - User data structure
- `ApiResponse<T>` - Generic API response
- `RootStackParamList` - Navigation parameters
- `AuthState` - Authentication state
- `AppState` - Global app state

## 🔐 Security Features

- Secure token storage using Keychain
- API request/response interceptors
- Input validation utilities
- Secure credential handling

## 🎨 Customization

### Adding New Screens
1. Create screen component in `src/screens/`
2. Add to navigation in `src/navigation/AppNavigator.tsx`
3. Export from `src/screens/index.ts`

### Adding New Components
1. Create component in appropriate `src/components/` subfolder
2. Export from `src/components/index.ts`

### Adding New API Endpoints
1. Add endpoint functions to `src/api/endpoints.ts`
2. Use the configured `apiClient` for consistency

## 📈 Performance Considerations

- React Query for efficient data caching
- Lazy loading for screens
- Optimized bundle size
- Memory leak prevention in custom hooks

## 🚨 Error Handling

- Global error boundaries
- API error interceptors
- Form validation with user-friendly messages
- Network error handling

## 📱 iOS Specific Features

- Native iOS navigation feel
- iOS-specific styling
- Safe area handling for iPhone X and newer
- iOS keychain integration

## 🤝 Contributing

1. Follow the existing folder structure
2. Use TypeScript for all new code
3. Follow the established naming conventions
4. Add proper error handling
5. Update this README for new features

## 📄 License

This project is licensed under the MIT License.

---

## 🎯 Next Steps

After setting up this template, consider adding:

- [ ] Push notifications
- [ ] Biometric authentication
- [ ] Deep linking
- [ ] Analytics integration
- [ ] Crash reporting
- [ ] CI/CD pipeline
- [ ] Unit and integration tests
- [ ] Storybook for component documentation

Happy coding! 🚀
