import React, { useState } from "react";
import styled from "styled-components/native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Platform, KeyboardAvoidingView } from "react-native";

import { StackParamList } from "../../navigation/types";
import { StackScreenProps } from "@react-navigation/stack";
import { auth } from "../../services/firebase/firebaseConfig";
import { useToast } from "global/zustand/useToast";

type AuthProps = StackScreenProps<StackParamList, "Auth">;

export const Auth = ({ navigation }: AuthProps) => {

  const { setToast } = useToast()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        navigation.replace('TabNavigator')
      })
      .catch((error) => {
        setToast("error", "Could not login")
        const errorCode = error.code;
        const errorMessage = error.message;

      });
  };

  return (
    <Container behavior={Platform.OS === "ios" ? "padding" : undefined}>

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
        <Input
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </InputContainer>

      <LoginButton onPress={handleLogin}>
        <LoginButtonText>Login</LoginButtonText>
      </LoginButton>

    </Container>
  );
}

const Container = styled(KeyboardAvoidingView)`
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
