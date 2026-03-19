import React from "react";
import { ScrollView } from "react-native";
import styled from "styled-components/native";
import { StackScreenProps } from "@react-navigation/stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { Icon } from "@components/icon";
import { AppLoad } from "@components/appLoad";
import { useAuthScreen } from "./useAuthScreen";
import { StackParamList } from "../../shared/navigation/types";

type AuthProps = StackScreenProps<StackParamList, "Auth">;

export const Auth = ({ }: AuthProps) => {

  const {
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
    seePassword,
    setSeePassword,
    buttonIsLoading,
  } = useAuthScreen()

  return (
    <Container>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <ScrollView contentContainerStyle={{ justifyContent: "center", flexGrow: 1 }}>

          <Header>
            <HeaderTitle>Login</HeaderTitle>
          </Header>

          <InputContainer>
            <Label>Email</Label>
            <Input
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </InputContainer>

          <InputContainer>
            <Label>Password</Label>
            <Row>
              <Input
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry={seePassword ? false : true}
              />
              <TouchableSeePassword onPress={() => setSeePassword(!seePassword)}>
                <Icon name={seePassword ? "eye" : "eye-invisible"} lib="antdesign" />
              </TouchableSeePassword>
            </Row>
          </InputContainer>

          <LoginButton onPress={handleLogin} disabled={buttonIsLoading}>
            {
              buttonIsLoading
                ? <AppLoad color={"onPrimary"} />
                : <LoginButtonText>Login</LoginButtonText>
            }
          </LoginButton>
        </ScrollView>
      </KeyboardAwareScrollView>
    </Container>
  );
}

const Container = styled(SafeAreaView)`
  flex: 1;
  padding: 20px;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  margin-bottom: 30px;
  align-items: center;
`;

const HeaderTitle = styled.Text`
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.onSurface};
`;

const InputContainer = styled.View`
  margin-bottom: 16px;
`;

const Label = styled.Text`
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.colors.onSurface};
`;

const Input = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.secondary,
}))`
  height: 56px;
  padding: 0px 16px;
  font-size: 16px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.onSurface};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const LoginButton = styled.TouchableOpacity`
  height: 56px;
  margin-top: 16px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const LoginButtonText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.onPrimary};
`;

const Row = styled.View`
  width: 100%;
  justify-content: center;
`;

const TouchableSeePassword = styled.TouchableOpacity`
  padding: 5px;
  margin-right: 5px;
  position: absolute;
  align-self: flex-end;
`