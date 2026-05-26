import React from "react";
import styled from "styled-components/native";
import { Modal, TouchableOpacity } from "react-native";

import { useModal } from "shared/global/zustand/useModal";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const GlobalModal = () => {
    const { isVisible, content, hideModal } = useModal();
    const insets = useSafeAreaInsets()

    return (
        <Modal visible={isVisible} transparent animationType="fade" style={{ marginBottom: insets.bottom }}>
            <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={hideModal}>
                <Overlay>
                    <Touchable activeOpacity={1}>
                        <ModalContainer>{content}</ModalContainer>
                    </Touchable>
                </Overlay>
            </TouchableOpacity>
        </Modal>
    );
};

const Overlay = styled.View`
  flex: 1;
  align-items: center;
  justify-content: flex-end;
  background-color: rgba(0, 0, 0, 0.5);
`;

const ModalContainer = styled.View`
  width: 100%;
  padding: 20px;
  min-height: 50%;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Touchable = styled.TouchableOpacity`
    width: 100%;
    min-height: 50%;
    max-height: 80%;
    justify-content: flex-end;
`;