import { useState, useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch } from '../store';
import { setNetworkStatus } from '../store/slices/appSlice';

export const useNetworkStatus = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [connectionType, setConnectionType] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      setConnectionType(state.type);
      dispatch(setNetworkStatus(state.isConnected ? 'online' : 'offline'));
    });

    return () => unsubscribe();
  }, [dispatch]);

  return {
    isConnected,
    connectionType,
    isOnline: isConnected === true,
    isOffline: isConnected === false,
  };
};

export const useDeviceInfo = () => {
  const [deviceInfo, setDeviceInfo] = useState({
    brand: '',
    model: '',
    systemVersion: '',
    bundleId: '',
    buildNumber: '',
    version: '',
    deviceId: '',
    isEmulator: false,
  });

  useEffect(() => {
    const getDeviceInfo = async () => {
      try {
        const DeviceInfo = require('react-native-device-info');
        
        const info = {
          brand: await DeviceInfo.getBrand(),
          model: await DeviceInfo.getModel(),
          systemVersion: DeviceInfo.getSystemVersion(),
          bundleId: DeviceInfo.getBundleId(),
          buildNumber: DeviceInfo.getBuildNumber(),
          version: DeviceInfo.getVersion(),
          deviceId: await DeviceInfo.getUniqueId(),
          isEmulator: await DeviceInfo.isEmulator(),
        };
        
        setDeviceInfo(info);
      } catch (error) {
        console.error('Error getting device info:', error);
      }
    };

    getDeviceInfo();
  }, []);

  return deviceInfo;
};

export const useKeychain = () => {
  const setKeychainValue = async (key: string, value: string): Promise<boolean> => {
    try {
      const Keychain = require('react-native-keychain');
      await Keychain.setInternetCredentials(key, key, value);
      return true;
    } catch (error) {
      console.error('Error setting keychain value:', error);
      return false;
    }
  };

  const getKeychainValue = async (key: string): Promise<string | null> => {
    try {
      const Keychain = require('react-native-keychain');
      const credentials = await Keychain.getInternetCredentials(key);
      if (credentials && credentials.password) {
        return credentials.password;
      }
      return null;
    } catch (error) {
      console.error('Error getting keychain value:', error);
      return null;
    }
  };

  const removeKeychainValue = async (key: string): Promise<boolean> => {
    try {
      const Keychain = require('react-native-keychain');
      await Keychain.resetInternetCredentials(key);
      return true;
    } catch (error) {
      console.error('Error removing keychain value:', error);
      return false;
    }
  };

  return {
    setKeychainValue,
    getKeychainValue,
    removeKeychainValue,
  };
};
