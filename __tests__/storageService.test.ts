import { storageService } from "services/storage/storageService";

describe("Storage service tests", () => {
    it("should save a value in the local storage and retrieve it", async () => {
        const key = "testKey";
        const value = { name: "John Doe", age: 30 };

        await storageService.save(key, value);
        const loadedValue = await storageService.load<typeof value>(key);

        expect(loadedValue).toEqual(value);
    })

    it("should remove a value from the local storage", async () => {
        const key = "testKeyToRemove";
        const value = "This will be removed";

        await storageService.save(key, value);
        await storageService.remove(key);
        const loadedValue = await storageService.load<string>(key);

        expect(loadedValue).toBeNull();
    })
})