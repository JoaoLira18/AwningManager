import React, { useEffect } from "react";
import styled from "styled-components/native";
import { StackScreenProps } from "@react-navigation/stack";

import { Icon } from "@components/icon";
import { AppText } from "@components/appText";
import { StackParamList } from "navigation/types";
import { SafeAreaView } from "react-native-safe-area-context";

type DashboardProps = StackScreenProps<StackParamList, "Dashboard">;

export const Dashboard = ({ navigation }: DashboardProps) => {

  return (
    <Container>
      <Header>
        <Touchable onPress={() => navigation.navigate("Configuration")}>
          <Icon name="settings" lib="ionicons" size={25} />
        </Touchable>
      </Header>
      <TitleContainer>
        <AppText tKey={"dashboard"} />
      </TitleContainer>
    </Container>
  );
}

const Container = styled(SafeAreaView)`
    flex: 1;
    align-items: center;
    justify-content: flex-start;
    background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  width: 100%;
  padding: 16px;
  flex-direction: row;
  align-items: center;
  padding-bottom: 8px;
  justify-content: flex-end;
`;

const Touchable = styled.TouchableOpacity``;

const TitleContainer = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
`;