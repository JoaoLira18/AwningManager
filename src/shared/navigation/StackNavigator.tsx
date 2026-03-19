import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { StackParamList } from "./types";
import { TabNavigator } from "./TabNavigator";
import { Auth, Splash, Clients, Configuration, Schedules } from "../../features";
import { AddClient } from "../../features/clients/components/addNewClient";
import { OrderDetails } from "@features/orders/components/ordersDetails";
import { ClientDetails } from "@features/clients/components/clientDetails";
import { NewServiceOrder } from "@features/orders/components/newServiceOrder";
import { NewSchedule } from "@features/schedule/components/newSchedule";

const Stack = createNativeStackNavigator<StackParamList>();

export default function StackNavigator() {
    return (
        <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Auth" component={Auth} />
            <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen name="Clients" component={Clients} />
            <Stack.Screen name="Schedules" component={Schedules} />
            <Stack.Screen name="AddClient" component={AddClient} />
            <Stack.Screen name="NewSchedule" component={NewSchedule} />
            <Stack.Screen name="TabNavigator" component={TabNavigator} />
            <Stack.Screen name="OrderDetails" component={OrderDetails} />
            <Stack.Screen name="ClientDetails" component={ClientDetails} />
            <Stack.Screen name="Configuration" component={Configuration} />
            <Stack.Screen name="NewServiceOrder" component={NewServiceOrder} />
        </Stack.Navigator>
    );
}
