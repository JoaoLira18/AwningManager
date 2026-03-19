import React, { useState } from "react"
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet
} from "react-native"
import styled from "styled-components/native"
import { AppText } from "./appText"
import { useTheme } from "shared/global/zustand/useTheme"
import { t } from "i18next"

type Props = {
  visible: boolean
  onCancel: () => void
  onConfirm: (value: string) => void
}

export const InputAlert = ({ visible, onCancel, onConfirm }: Props) => {
  const { theme: { colors } } = useTheme()
  const [value, setValue] = useState("")

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <AppText style={styles.title} tKey="conclude_service_order" />

          <TextInput
            value={value}
            style={styles.input}
            onChangeText={setValue}
            keyboardType="number-pad"
            placeholderTextColor={colors.secondary}
            placeholder={t("final_service_price")}
          />

          <View style={styles.actions}>
            <TouchableCancel onPress={onCancel}>
              <AppText tKey="cancel" />
            </TouchableCancel>

            <TouchableConfirm
              onPress={() => {
                onConfirm(value)
                setValue("")
              }}
            >
              <AppText tKey="confirm" color="onPrimary" />
            </TouchableConfirm>
          </View>
        </View>
      </View>
    </Modal>
  )
}

const TouchableCancel = styled.TouchableOpacity`
  padding: 5px 10px;
  align-items: center;
`;

const TouchableConfirm = styled.TouchableOpacity`
  padding: 5px 10px;
  border-radius: 10px;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },
  container: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
})
