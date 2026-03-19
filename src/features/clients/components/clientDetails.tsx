import { ScrollView } from "react-native";
import styled from "styled-components/native";
import { StackParamList } from "shared/navigation/types";
import { RouteProp, useNavigation } from "@react-navigation/native";
import React, { memo, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { getClientById } from "../repositories";
import { ClientType } from "../repositories/types";
import { UserRoleEnum, useUserStore } from "shared/global/zustand/useUserStore";
import { Icon, GoBack, AppText, AppLoad } from "@components/index";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useToast } from "shared/global/zustand/useToast";

type ClientDetailsRouteProp = RouteProp<StackParamList, "ClientDetails">;
type NavigationProp = NativeStackNavigationProp<StackParamList>;

type Props = {
  route: ClientDetailsRouteProp;
};

type InformationRowProps = {
  text: string,
  icon: string,
  value: string | undefined,
}

export const ClientDetails = memo(({ route: { params: { id } } }: Props) => {

  const { setToast } = useToast()
  const { user } = useUserStore()
  const navigation = useNavigation<NavigationProp>()

  const [loading, setLoading] = useState(true)
  const [clientDetails, setClientDetails] = useState<ClientType>()

  useEffect(() => {
    getClientById(id)
      .then((client) => setClientDetails(client))
      .catch(_ => {setToast("error", "client_load_failed"), navigation.goBack()})
      .finally(() => setLoading(false))
  }, [])

  const InformationRow = ({ text, value, icon }: InformationRowProps) => {
    return <InfoRow>
      <Icon name={icon} lib="ionicons" style={{ padding: 5, marginRight: 20 }} />
      <InfoText>
        <AppText tKey={text} />
        {
          value
            ? <SubText>{value}</SubText>
            : <AppText tKey={"without_info"} color="secondary" size="sm" />
        }
      </InfoText>
    </InfoRow>
  }

  return (
    loading
      ? <AppLoad />
      : <Container>
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
          <Header>
            <GoBack />
            <AppText tKey={"client_details"} weight="bold" size="lg" color="onBackground" />
          </Header>
          <AppText
            size="md"
            weight="bold"
            color="onBackground"
            tKey={"contact_info"}
            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4 }}
          />
          <InformationRow text="name" value={clientDetails?.name} icon="person-outline" />
          <InformationRow text="phone" value={clientDetails?.phone} icon="phone-portrait-outline" />
          <InformationRow text="email" value={clientDetails?.email} icon="mail-outline" />

          <AppText
            size="md"
            weight="bold"
            color="onBackground"
            tKey={"address"}
            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4 }}
          />
          <InformationRow text="home_address" value={clientDetails?.address} icon="home-outline" />

          <AppText
            size="md"
            weight="bold"
            tKey={"notes"}
            color="onBackground"
            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4 }}
          />

          <InformationRow text="notes" value={clientDetails?.observations} icon="reorder-four" />
        </ScrollView>
        {
          user.role === UserRoleEnum.ADMIN
            ? <SaveButton onPress={() => navigation.navigate("AddClient", { oldClientInfo: clientDetails })}>
              <AppText tKey={"edit_client"} size="md" color="onPrimary" weight="bold" />
            </SaveButton>
            : <></>
        }
      </Container>
  )
});

const Container = styled(SafeAreaView)`
  flex: 1;
  padding-top: 10px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  align-items: center;
  margin-bottom: 10px;
  justify-content: center;
`;

const InfoRow = styled.View`
  min-height: 72px;
  padding: 12px 16px;
  flex-direction: row;
  align-items: center;
  border-bottom-width: 1px;
  justify-content: space-between;
  border-bottom-color: ${({ theme }) => theme.colors.outline};
  background-color: ${({ theme }) => theme.colors.background};
`;

const InfoText = styled.View`
  flex-direction: column;
  justify-content: center;
  flex: 1;
`;

const SubText = styled.Text`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const EditButton = styled.TouchableOpacity`
  margin-left: 12px;
  align-items: center;
  justify-content: center;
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