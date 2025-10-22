import styled from "styled-components/native";
import { AppText } from "./appText";

interface EmptyProps {
    emptyText: string,
}

export const Empty = ({ emptyText }: EmptyProps) => {
    return <Container>
        <AppText tKey={emptyText} color="outline" />
    </Container>
}

const Container = styled.View`
    height: 100%;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }) => theme.colors.background};
`;