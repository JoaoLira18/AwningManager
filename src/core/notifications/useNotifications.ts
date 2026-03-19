// core/notifications/useNotifications.ts
import { useEffect, useRef } from "react"
import * as Notifications from "expo-notifications"
import { useAppNavigation } from "shared/navigation/useAppNavigation"
import { registerForPushNotifications } from "./notificationsService"

export const useNotifications = () => {
    const { goToOrderDetails, goToClientDetails } = useAppNavigation()
    const notificationListener = useRef<any>(null)
    const responseListener = useRef<any>(null)

    useEffect(() => {
        registerForPushNotifications()

        // fires when notification is received while app is open
        notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
            console.log("Notification received:", notification)
        })

        // fires when user taps the notification
        responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
            const data = response.notification.request.content.data

            // navigate based on notification type
            if (data.type === "order" && data.id) {
                goToOrderDetails(data.id as string)
            }
            if (data.type === "client" && data.id) {
                goToClientDetails(data.id as string)
            }
        })

        return () => {
            notificationListener.current?.remove()
            responseListener.current?.remove()
        }
    }, [])
}