
import React from "react";
import { ThemeProvider } from "styled-components/native";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from 'react-native-safe-area-context';

import "./core/translation/index";

import { GlobalModal } from "@components/globalModal";
import { useTheme } from "./shared/global/zustand/useTheme";
import StackNavigator from "./shared/navigation/StackNavigator";
import { GlobalToastHandler } from "shared/services/toast/globalToast";
import { useNotifications } from "core/notifications/useNotifications";

export default function App() {
    const { theme } = useTheme()


    return (
        <SafeAreaProvider>
            <ThemeProvider theme={theme}>
                <NavigationContainer>
                    <NotificationsSetup />
                    <StackNavigator />
                </NavigationContainer>
                <GlobalToastHandler />
                <GlobalModal />
            </ThemeProvider>
        </SafeAreaProvider>
    );
}

const NotificationsSetup = () => {
    useNotifications()
    return null
}