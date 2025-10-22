import styled from "styled-components/native";

import { AppText } from "./appText";
import { Icon } from "./icon";
import { memo } from "react";

interface PickerButtonProps {
    text: string;
    onPress: () => void;
}

export const PickerButton = memo(({ text, onPress }: PickerButtonProps) => {
    return <Container onPress={onPress}>
        <AppText tKey={text} />
        <IconWrapper>
            <Icon name="chevron-up" lib="feather" color="onSurface" size={16} />
            <Icon name="chevron-down" lib="feather" color="onSurface" size={16} />
        </IconWrapper>
    </Container>
})

const Container = styled.TouchableOpacity`
    width: 100%;
    height: 48px;
    padding: 0 16px;
    align-items: center;
    flex-direction: row;
    border-radius: 8px;
    justify-content: space-between;
    background-color: ${({ theme }) => theme.colors.surface};
`;

const IconWrapper = styled.View`
    align-items: center;
    justify-content: center;
`;