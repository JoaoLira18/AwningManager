import { ClientType } from "@features/clients/repositories/types";
import { GestureResponderEvent } from "react-native";

type TabParamList = {
    Orders: undefined;
    Clients: undefined;
    Schedules: undefined;
    Dashboard: undefined;
    Configuration: undefined;
};

type StackParamList = {
    Auth: undefined;
    Orders: undefined;
    Splash: undefined;
    Clients: undefined;
    Schedules: undefined;
    Dashboard: undefined;
    NewSchedule: undefined;
    TabNavigator: undefined;
    Configuration: undefined;
    NewServiceOrder: { orderId?: string };
    OrderDetails: { id: string };
    ClientDetails: { id: string };
    AddClient: { oldClientInfo?: ClientType };
};

interface TabBarButtonProps {
    focused: boolean;
    routeName: string;
    onPress?: (event: GestureResponderEvent) => void;
}

export { TabParamList, StackParamList, TabBarButtonProps }