import styled from "styled-components/native"
import { ActivityIndicator } from "react-native";
import { useTheme } from "shared/global/zustand/useTheme";
import { darkTheme } from "shared/theme";

type ColorKey = keyof typeof darkTheme.colors

export const AppLoad = ({ color }: { color?: ColorKey }) => {
    const { theme } = useTheme()
    return <Container>
        <ActivityIndicator color={color ? theme.colors[color] : theme.colors.primary} size={"small"} />
    </Container>
}

const Container = styled.View`
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: center;
`;
