import { useTheme } from "global/zustand/useTheme";
import { ActivityIndicator } from "react-native";
import styled from "styled-components/native"

export const AppLoad = () => {
    const { theme } = useTheme()
    return <Container>
        <ActivityIndicator color={theme.colors.primary} size={"small"} />
    </Container>
}

const Container = styled.View`
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: center;
`;
