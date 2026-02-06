import { ScrollView } from "react-native";
import styled from "styled-components/native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "@components/appText";
import { getAuth, signOut } from "firebase/auth";
import { StackParamList } from "navigation/types";
import { useTheme } from "global/zustand/useTheme";
import { StackScreenProps } from "@react-navigation/stack";
import { AppLoad, SalesCommissionBox } from "@components/index";
import { getOrdersWithTime } from "@screens/dashboard/repositories";
import { formatSellerData } from "services/format/salesmanDataFormat";
import { UserRoleEnum, useUserStore } from "global/zustand/useUserStore";

type ConfigurationProps = StackScreenProps<StackParamList, "Configuration">;

export const Configuration = ({ navigation }: ConfigurationProps) => {
  const { user, clearUser } = useUserStore()
  const { setIsDark, isDark } = useTheme()
  const [isLoading, setIsLoading] = useState(true)
  const [sellerData, setSellerData] = useState<{ id: String, name: string, total: number }[]>([])

  const seller = sellerData[0] ?? null;
  const isSalesman = user.role === UserRoleEnum.SALESMAN;

  useEffect(() => {
    if (isSalesman) {
      requestOrdersFromLastMonth();
    } else {
      setSellerData([]);
      setIsLoading(false);
    }
  }, [user.role]);

  const logoutUser = async () => {
    const auth = getAuth();

    await signOut(auth).then(() => {
      clearUser()
      navigation.reset({
        index: 0,
        routes: [{ name: "Auth" }],
      });
    })
  }

  const requestOrdersFromLastMonth = async () => {
    try {
      setIsLoading(true);
      const orders = await getOrdersWithTime(1);
      const formatted = formatSellerData(orders);
      setSellerData(formatted);
    } catch (error) {
      console.error("Failed to load seller orders", error);
      setSellerData([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Header>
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
              tKey="theme_text"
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

        {
          isSalesman && isLoading
            ? <AppLoad />
            : seller
              ? sellerData.map((item, index) => {
                if (item.id === user.id) {
                  return <SalesCommissionBox
                    key={index}
                    commissionPercent={10}
                    totalSales={item.total}
                    salesmanName={item.name}
                  />
                }
              })
              : <></>
        }
      </ScrollView>

      <LogoutButton onPress={logoutUser}>
        <AppText tKey="logout" size="md" weight="bold" color="onPrimary" />
      </LogoutButton>
    </Container>
  );
}

const Container = styled(SafeAreaView)`
  flex: 1;
  padding: 10px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  align-items: center;
  justify-content: center;
  justify-content: center;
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