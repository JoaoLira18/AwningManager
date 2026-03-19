import * as Device from "expo-device"
import Constants from "expo-constants"
import { Platform } from "react-native"
import { db } from "core/firebase/firebaseConfig"
import { updateDoc, doc } from "firebase/firestore"
import * as Notifications from "expo-notifications"

import { StorageKeys } from "core/storage/storageKeys"
import { secureStorageService } from "core/storage/secureStorageService"

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true, 
    }),
})

export const registerForPushNotifications = async (): Promise<string | null> => {
    if (!Device.isDevice) {
        console.warn("Push notifications only work on physical devices")
        return null
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync()
    let finalStatus = existingStatus

    if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync()
        finalStatus = status
    }

    if (finalStatus !== "granted") {
        console.warn("Permission not granted for notifications")
        return null
    }

    if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
            name: "default",
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
        })
    }

    const projectId = Constants.expoConfig?.extra?.eas?.projectId
    const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data

    await secureStorageService.save(StorageKeys.PUSH_TOKEN, token)

    return token
}

export const saveTokenToFirestore = async (userId: string) => {
    try {
        let token = await secureStorageService.load(StorageKeys.PUSH_TOKEN)

        if (!token) {
            token = await registerForPushNotifications()
        }

        if (!token) {
            console.warn("Could not get push token")
            return
        }

        await updateDoc(doc(db, "users", userId), {
            pushToken: token
        })

    } catch (error) {
        console.error("Failed to save push token to Firestore", error)
    }
}
