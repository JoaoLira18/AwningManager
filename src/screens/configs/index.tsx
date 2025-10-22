import React from "react";
import { ScrollView } from "react-native";
import styled from "styled-components/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "@components/appText";
import { GoBack } from "../../components/backButton";
import { useTheme } from "global/zustand/useTheme";
import { useUserStore } from "global/zustand/useUserStore";

export const Configuration = () => {
  const { user } = useUserStore()
  const { setIsDark, isDark } = useTheme()

  return (
    <Container>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Header>
          <GoBack />
          <AppText
            size="lg"
            weight="bold"
            tKey={"config"}
            style={{
              flex: 1,
              textAlign: "center"
            }}
          />
        </Header>

        <SettingTouchable onPress={() => setIsDark(!isDark)}>
          <Setting>
            <AppText
              size="md"
              tKey="theme"
              values={{ "theme": isDark ? "light" : "dark" }}
            />
            <Row>
              <AppText
                size="sm"
                color="secondary"
                style={{ marginRight: 5 }}
                tKey={"change_theme"}
              />
              <AppText
                size="sm"
                color="secondary"
                tKey={isDark ? "light" : "dark"}
              />
            </Row>
          </Setting>
          <AppText
            size="md"
            tKey={isDark ? "dark" : "light"}
          />
        </SettingTouchable>

        <SettingTouchable>
          <Setting>
            <AppText
              size="md"
              tKey="language"
            />
            <AppText
              size="sm"
              tKey="portuguese"
              color="secondary"
            />
          </Setting>
          <AppText
            size="md"
            tKey="portuguese"
          />
        </SettingTouchable>

        <AppText
          size="md"
          weight="bold"
          tKey="account"
          style={{ paddingBottom: 8, padding: 16 }}
        />
        <SettingTouchable>
          <Setting>
            <AppText
              size="md"
              tKey="email"
            />
            <AppText
              size="sm"
              tKey={user.email}
              color="secondary"
            />
          </Setting>
        </SettingTouchable>

        <SettingTouchable>
          <Setting>
            <AppText
              size="md"
              tKey="permission"
            />
            <AppText
              size="sm"
              tKey={user.role}
              color="secondary"
            />
          </Setting>
        </SettingTouchable>
      </ScrollView>

      <LogoutButton>
        <AppText tKey="logout" size="md" weight="bold" color="onPrimary" />
      </LogoutButton>
    </Container>
  );
}

const Container = styled(SafeAreaView)`
  flex: 1;
  padding: 0 10px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  padding: 16px;
  flex-direction: row;
  align-items: center;
  padding-bottom: 8px;
  justify-content: space-between;
`;

const SettingTouchable = styled.TouchableOpacity`
  padding: 16px;
  min-height: 72px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-bottom-width: 1px;
  border-color: ${({ theme }) => theme.colors.surface};
`;

const Setting = styled.View`
  flex-direction: column;
`;

const Row = styled.View`
  flex-direction: row;
`;

const LogoutButton = styled.TouchableOpacity`
  height: 48px;
  margin: 12px 16px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;