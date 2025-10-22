import styled from "styled-components/native";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import { StackScreenProps } from "@react-navigation/stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { AppText } from "@components/appText";
import { useToast } from "global/zustand/useToast";
import { GoBack } from "../../../components/backButton";
import { addClient, updateClient } from "../repositories";
import { StackParamList } from "../../../navigation/types";

type AddClientProps = StackScreenProps<StackParamList, "AddClient">;

export const AddClient = ({ navigation, route: { params: { oldClientInfo } } }: AddClientProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [observations, setObservations] = useState("");

  const { t } = useTranslation()
  const { setToast } = useToast()

  useEffect(() => {
    setOlderClientInfo()
  }, [])

  const setOlderClientInfo = () => {
    if (oldClientInfo !== undefined) {
      oldClientInfo.name && setName(oldClientInfo.name)
      oldClientInfo.phone && setPhone(oldClientInfo.phone)
      oldClientInfo.email && setEmail(oldClientInfo.email)
      oldClientInfo.address && setAddress(oldClientInfo.address)
      oldClientInfo.observations && setObservations(oldClientInfo.observations)
    }
  }

  const handleSave = async () => {

    if (oldClientInfo !== undefined) {
      if (
        (oldClientInfo.name === name) &&
        oldClientInfo.address === address &&
        oldClientInfo.email === email &&
        oldClientInfo.observations === observations &&
        oldClientInfo.phone === phone
      ) {
        setToast("warning", "nothing_changed")
        return
      }

      updateClient(oldClientInfo.id, {
        name,
        email,
        phone,
        address,
        observations,
      })
        .then(() => {
          navigation.goBack()
          setToast("success", "client_updated")
        })
        .catch(() => setToast("error", "Failed to update client"))
      return
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setToast("warning", "Please fill name, phone and address");
      return;
    }

    addClient({ name, phone, email, address, observations })
      .then(() => {
        setToast("success", "The client was saved successfully");
        navigation.goBack();
      })
      .catch(() => setToast("error", "Failed to save client"))
  };

  return (
    <Container>
      <KeyboardAwareScrollView
        enableOnAndroid
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Header>
          <GoBack />
          <AppText
            size="lg"
            weight="bold"
            style={{ textAlign: "center", flex: 1 }}
            tKey={oldClientInfo?.name ? "update_client" : "new_client"}
          />
        </Header>

        <AllFieldsWrapper>
          <Input
            value={name}
            onChangeText={setName}
            placeholder={t("client_name")}
          />

          <Input
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder={t("phone_number")}
          />

          <Input
            value={email}
            onChangeText={setEmail}
            placeholder={t("email")}
            keyboardType="email-address"
          />

          <Input
            value={address}
            placeholder="Address"
            onChangeText={setAddress}
          />

          <TextArea
            multiline
            value={observations}
            placeholder={t("observation")}
            onChangeText={setObservations}
          />
        </AllFieldsWrapper>

      </KeyboardAwareScrollView>
      <SaveButton onPress={handleSave}>
        <AppText tKey={"save"} size="md" color="onPrimary" weight="bold" />
      </SaveButton>
    </Container>
  );
};

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  padding: 16px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const AllFieldsWrapper = styled.View`
  width: 100%;
  height: 70%;
  max-width: 480px;
  padding: 12px 16px;
  margin: 20px 0 20px 0;
`;

const Input = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.secondary
}))`
  height: 56px;
  font-size: 16px;
  padding: 5px 16px;
  border-radius: 12px;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.onSurface};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const TextArea = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.secondary
}))`
  flex: 1;
  text-align: top;
  font-size: 16px;
  min-height: 140px;
  max-height: 240px;
  padding: 12px 16px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.onSurface};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const SaveButton = styled.TouchableOpacity`
  width: 90%;
  height: 48px;
  bottom: 50px;
  position: absolute;
  align-self: center;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;