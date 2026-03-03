import * as SecureStore from 'expo-secure-store';
import { secureStorageService } from 'services/storage/secureStorageService';

jest.mock('expo-secure-store', () => ({
    getItemAsync: jest.fn(),
    setItemAsync: jest.fn(),
    deleteItemAsync: jest.fn(),
}));

describe('secureStorageService', () => {
    it('should save a value in secure storage and retrieve it', async () => {
        (SecureStore.getItemAsync as jest.Mock).mockResolvedValue('This is a secure value');

        const key = 'testKey';
        const value = 'This is a secure value';

        const loadedValue = await secureStorageService.load(key);

        expect(loadedValue).toEqual(value);
    })

    it('should call setItemAsync with the correct key and value', async () => {
        const key = 'testKey';
        const value = 'mySecureValue';

        await secureStorageService.save(key, value);

        expect(SecureStore.setItemAsync).toHaveBeenCalledWith(key, value);
    });

    it('should retrieve the saved token', async () => {
        (SecureStore.getItemAsync as jest.Mock).mockResolvedValue('my-token');

        const result = await secureStorageService.load('token');

        console.log('Loaded token:', result);

        expect(result).toBe('my-token');
    });
});