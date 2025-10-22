import React, { useEffect, useRef } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Animated, StyleSheet, TouchableWithoutFeedback } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { TabBarButtonProps, TabParamList } from "./types";
import { Orders, Clients, Schedules, Dashboard } from "../screens";
import { useTheme } from "global/zustand/useTheme";

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator = () => {
    const { theme } = useTheme()

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    borderTopWidth: 0,
                    backgroundColor: theme.colors.background,
                },
                tabBarButton: (props) => {

                    return (
                        <TabBarButton
                            routeName={route.name}
                            onPress={props.onPress!}
                            focused={Boolean(props["aria-selected"])}
                        />
                    );
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={Dashboard} />
            <Tab.Screen name="Clients" component={Clients} />
            <Tab.Screen name="Orders" component={Orders} />
            <Tab.Screen name="Schedules" component={Schedules} />
        </Tab.Navigator>
    );
}

const TabBarButton = ({ onPress, focused, routeName }: TabBarButtonProps) => {
    const scaleValue = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.spring(scaleValue, {
            toValue: focused ? 1.2 : 0.9,
            useNativeDriver: true,
        }).start();
    }, [focused]);

    const tabButtonIcon = () => {
        switch (routeName) {
            case "Dashboard":
                return focused ? "grid" : "grid-outline";
            case "Clients":
                return focused ? "people" : "people-outline";
            case "Orders":
                return focused ? "newspaper" : "newspaper-outline";
            case "Schedules":
                return focused ? "calendar" : "calendar-outline";
            default:
                return focused ? "grid" : "grid-outline";
        }
    }

    return (
        <TouchableWithoutFeedback onPress={onPress}>
            <Animated.View
                style={[
                    styles.tabButton,
                    { transform: [{ scale: scaleValue }] },
                ]}
            >
                <Ionicons
                    size={24}
                    name={tabButtonIcon()}
                    color={focused ? "#1991e6" : "#4e7997"}
                />
            </Animated.View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    tabButton: {
        alignItems: "center",
        justifyContent: "center",
        padding: 8,
    },
});