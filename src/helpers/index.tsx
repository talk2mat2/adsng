import AsyncStorage from '@react-native-async-storage/async-storage';
import ImageResizer from 'react-native-image-resizer';
const TOKEN_KEY = 'authToken';

/**
 * Stores the token in AsyncStorage
 * @param {string} token - The JWT or access token
 */
export const storeToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.error('Error storing token:', error);
  }
};

/**
 * Retrieves the token from AsyncStorage
 * @returns {Promise<string | null>} - The stored token or null if not found
 */
export const getToken = async (): Promise<string | null> => {
  try {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    return token;
  } catch (error) {
    console.error('Error retrieving token:', error);
    return null;
  }
};

/**
 * Removes the token from AsyncStorage (e.g., during logout)
 */
export const removeToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

const TokenStorage = {
  /**
   * Save a token under a specific key name.
   * @param {string} key - The storage key (e.g., 'authToken', 'refreshToken', etc.)
   * @param {string} value - The token value to store.
   */
  async save(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error(`Error saving token (${key}):`, error);
    }
  },

  /**
   * Retrieve a token by key.
   * @param {string} key - The storage key name.
   * @returns {Promise<string | null>} - The token value or null if not found.
   */
  async get(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error(`Error retrieving token (${key}):`, error);
      return null;
    }
  },

  /**
   * Remove a stored token by key.
   * @param {string} key - The storage key name.
   */
  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing token (${key}):`, error);
    }
  },

  /**
   * Clear all stored tokens (use carefully).
   */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing all tokens:', error);
    }
  },
};

export default TokenStorage;


export const formatNumberWithCommas = (value: string) => {
  if (!value) return '';
  return Number(value).toLocaleString();
};

export const compressImage = async (asset: any) => {
  try {
    const resized = await ImageResizer.createResizedImage(
      asset.uri,
      1024,           // max width
      1024,           // max height
      'JPEG',         // format
      70,             // quality (0–100)
      0,              // rotation
    );

    return {
      uri: resized.uri,
      type: 'image/jpeg',
      fileName: asset.fileName || `profile_${Date.now()}.jpg`,
    };
  } catch (err) {
    console.log('Image compression error', err);
    return asset; // fallback to original
  }
};
