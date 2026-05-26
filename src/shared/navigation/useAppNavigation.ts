import { StackParamList } from "./types";
import { ClientType } from "@features/clients/repositories/types";
import { useNavigation, NavigationProp } from "@react-navigation/native";

export const useAppNavigation = () => {
    const navigation = useNavigation<NavigationProp<StackParamList>>();

    return {
        // Auth
        goToAuth: () => navigation.reset({
            index: 0,
            routes: [{ name: "Auth" }],
        }),
        goToSplash: () => navigation.navigate("Splash"),

        // Main
        goToTabNavigator: () => navigation.reset({
            index: 0,
            routes: [{ name: "TabNavigator" }],
        }),

        // Clients
        goToClients: () => navigation.navigate("Clients"),
        goToClientDetails: (id: string) => navigation.navigate("ClientDetails", { id }),
        goToAddClient: (oldClientInfo?: ClientType) => navigation.navigate("AddClient", { oldClientInfo }),

        // Orders
        goToOrderDetails: (id: string) => navigation.navigate("OrderDetails", { id }),
        goToNewServiceOrder: (orderId?: string) => navigation.navigate("NewServiceOrder", { orderId }),

        // Schedules
        goToSchedules: () => navigation.navigate("Schedules"),
        goToNewSchedule: () => navigation.navigate("NewSchedule"),

        // Configuration
        goToConfiguration: () => navigation.navigate("Configuration"),

        // General
        goBack: () => navigation.goBack(),
    };
};