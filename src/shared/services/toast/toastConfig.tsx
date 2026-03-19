import React from "react";
import { useTheme } from "shared/global/zustand/useTheme";
import { BaseToast, ErrorToast } from "react-native-toast-message";

export const toastConfig = {
  success: (props: any) => {
    // const { theme } = useTheme()
    return (
      <BaseToast
        {...props}
        style={{ borderLeftColor: "green", borderRadius: 12 }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 16,
          fontWeight: "600",
          color: "green",
        }}
        text2Style={{
          fontSize: 14,
          color: "black",
        }}
      />
    )
  },

  error: (props: any) => {
    // const { theme } = useTheme()
    return (
      <ErrorToast
        {...props}
        style={{ borderLeftColor: "red", borderRadius: 12 }}
        text1Style={{
          fontSize: 16,
          fontWeight: "600",
          color: "red",
        }}
        text2Style={{
          fontSize: 14,
          color: "#333",
        }}
      />
    )
  },

  warning: (props: any) => {
    // const { theme } = useTheme()
    return (
      <BaseToast
        {...props}
        style={{ borderLeftColor: "orange", borderRadius: 12 }}
        text1Style={{
          fontSize: 16,
          fontWeight: "600",
          color: "orange",
        }}
        text2Style={{
          fontSize: 14,
          color: "#333",
        }}
      />
    )
  },
};
