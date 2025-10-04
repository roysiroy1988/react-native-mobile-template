import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const deviceUtils = {
  // Screen dimensions
  screenWidth: width,
  screenHeight: height,
  
  // Device type detection
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  
  // iPhone X and newer detection
  isIPhoneX: () => {
    return (
      Platform.OS === 'ios' &&
      !Platform.isPad &&
      !Platform.isTV &&
      (height === 780 ||
        width === 780 ||
        height === 812 ||
        width === 812 ||
        height === 844 ||
        width === 844 ||
        height === 896 ||
        width === 896 ||
        height === 926 ||
        width === 926 ||
        height === 932 ||
        width === 932)
    );
  },
  
  // Small device detection
  isSmallDevice: () => {
    return width < 375;
  },
  
  // Tablet detection
  isTablet: () => {
    return (width / height) < 1.6;
  },
  
  // Get status bar height
  getStatusBarHeight: () => {
    if (Platform.OS === 'ios') {
      return deviceUtils.isIPhoneX() ? 44 : 20;
    }
    return 0;
  },
  
  // Get bottom safe area height
  getBottomSafeAreaHeight: () => {
    return deviceUtils.isIPhoneX() ? 34 : 0;
  },
};

export const formatUtils = {
  // Format currency
  formatCurrency: (amount: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  },
  
  // Format date
  formatDate: (date: Date | string, format: 'short' | 'long' | 'time' = 'short'): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    switch (format) {
      case 'short':
        return dateObj.toLocaleDateString();
      case 'long':
        return dateObj.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
      case 'time':
        return dateObj.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        });
      default:
        return dateObj.toLocaleDateString();
    }
  },
  
  // Format file size
  formatFileSize: (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },
  
  // Truncate text
  truncateText: (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  },
  
  // Capitalize first letter
  capitalizeFirst: (text: string): string => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  },
  
  // Format phone number
  formatPhoneNumber: (phoneNumber: string): string => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    
    return phoneNumber;
  },
};

export const validationUtils = {
  // Email validation
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },
  
  // Password validation
  isValidPassword: (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  },
  
  // Phone number validation
  isValidPhoneNumber: (phoneNumber: string): boolean => {
    const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
    return phoneRegex.test(phoneNumber);
  },
  
  // Required field validation
  isRequired: (value: string): boolean => {
    return value.trim().length > 0;
  },
  
  // Minimum length validation
  hasMinLength: (value: string, minLength: number): boolean => {
    return value.length >= minLength;
  },
  
  // Maximum length validation
  hasMaxLength: (value: string, maxLength: number): boolean => {
    return value.length <= maxLength;
  },
};

export const animationUtils = {
  // Easing functions
  easeInOut: (t: number): number => {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  },
  
  easeIn: (t: number): number => {
    return t * t;
  },
  
  easeOut: (t: number): number => {
    return t * (2 - t);
  },
};

export const debounce = (func: Function, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

export const throttle = (func: Function, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout> | null;
  let lastExecTime = 0;
  return (...args: any[]) => {
    const currentTime = Date.now();
    
    if (currentTime - lastExecTime > delay) {
      func.apply(null, args);
      lastExecTime = currentTime;
    } else {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(null, args);
        lastExecTime = Date.now();
      }, delay - (currentTime - lastExecTime));
    }
  };
};
