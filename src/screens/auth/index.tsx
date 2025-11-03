import React, { useState } from "react";
import styled from "styled-components/native";
import { Platform, ScrollView } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";

import { Icon } from "@components/icon";
import { useToast } from "global/zustand/useToast";
import { StackParamList } from "../../navigation/types";
import { StackScreenProps } from "@react-navigation/stack";
import { auth } from "../../services/firebase/firebaseConfig";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

type AuthProps = StackScreenProps<StackParamList, "Auth">;

export const Auth = ({ navigation }: AuthProps) => {

  const { setToast } = useToast()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seePassword, setSeePassword] = useState(false);

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        navigation.replace('TabNavigator')
      })
      .catch((error) => {
        setToast("error", "incorrect_credentials")
        const errorCode = error.code;
        const errorMessage = error.message;

      });
  };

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

          <LoginButton onPress={handleLogin}>
            <LoginButtonText>Login</LoginButtonText>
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