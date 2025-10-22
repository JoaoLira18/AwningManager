
import React from "react";
import { ThemeProvider } from "styled-components/native";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from 'react-native-safe-area-context';

import "./services/translation";

import { useTheme } from "./global/zustand/useTheme";
import { GlobalModal } from "@components/globalModal";
import StackNavigator from "./navigation/StackNavigator";
import { GlobalToastHandler } from "services/toast/globalToast";

export default function App() {
    const { theme } = useTheme()

    return (
        <SafeAreaProvider>
            <ThemeProvider theme={theme}>
                <NavigationContainer>
                    <StackNavigator />
                </NavigationContainer>
                <GlobalToastHandler />
                <GlobalModal />
            </ThemeProvider>
        </SafeAreaProvider>
    );
}