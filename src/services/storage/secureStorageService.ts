import * as SecureStore from "expo-secure-store";

export const secureStorageService = {
  async save(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (e) {
      console.error("Error saving to secure storage", e);
    }
  },

  async load(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (e) {
      console.error("Error loading from secure storage", e);
      return null;
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (e) {
      console.error("Error removing from secure storage", e);
    }
  },
};
