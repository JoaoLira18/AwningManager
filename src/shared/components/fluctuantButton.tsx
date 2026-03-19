import styled from "styled-components/native";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "shared/global/zustand/useTheme";
import { AppText } from "./appText";
import { ComponentProps, memo } from "react";
import { Icon, IconLibrary } from "./icon";

interface FluctuantButtonProps {
    text: string,
    iconName: string,
    onPress: () => void,
    iconLib?: IconLibrary,
}

export const FluctuantButton = memo(({ text, iconName, iconLib = "feather", onPress }: FluctuantButtonProps) => {

    return <Button onPress={onPress}>
        <Icon name={iconName} lib={iconLib} size={24} color="onPrimary" />
        <AppText tKey={text} weight="bold" size="md" color="onPrimary" />
    </Button>
})

const Button = styled.TouchableOpacity`
  gap: 8px;
  right: 15px;
  bottom: 15px;
  position: absolute;
  padding: 10px 20px;
  flex-direction: row;
  align-items: center;
  border-radius: 12px;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;