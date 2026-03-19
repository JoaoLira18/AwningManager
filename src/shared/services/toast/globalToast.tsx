import React, { useEffect } from "react";
import { toastConfig } from "./toastConfig";
import Toast from "react-native-toast-message";
import { useToast } from "shared/global/zustand/useToast";
import { t } from "i18next";

export const GlobalToastHandler = () => {
    const { type, message, clearToast } = useToast();

    useEffect(() => {
        if (message) {
            Toast.show({
                type,
                text1: t(type.toUpperCase()),
                text2: t(message),
            });
            clearToast();
        }
    }, [message]);

    return <Toast config={toastConfig} />;
}
