import { memo, useState } from "react";
import styled from "styled-components/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useModal } from "global/zustand/useModal";
import { Search, AppText } from "@components/index";
import { ClientSummaryType } from "@screens/clients/repositories/types";
import { ClientsList } from "@screens/clients/components/clientsList";

interface ClientsPickerProps {
  setClient: (client: ClientSummaryType) => void
}

export const ClientsPicker = memo(({ setClient }: ClientsPickerProps) => {

  const { hideModal } = useModal()

  const insets = useSafeAreaInsets()
  const [search, setSearch] = useState("")

  return <Container paddingBottom={insets.bottom}>
    <Line />
    <AppText tKey="select_client" size="xl" weight="bold" style={{ paddingVertical: 15, alignSelf: "center" }} />
    <Search search={search} placeholder={"search_clients"} setSearch={setSearch} style={{ marginBottom: 20 }} />
    <ClientsList
      search={search}
      showViewButton={false}
      showRefreshControl={false}
      onPress={(item) => {
        setClient(item)
        hideModal()
      }}
    />
  </Container>
})

const Container = styled.View<{ paddingBottom: number }>`
    bottom: 0;
    width: 100%;
    height: 100%;
    padding-bottom: ${({ paddingBottom }) => paddingBottom}px;
`;

const Line = styled.View`
  width: 50px;
  height: 5px;
  border-radius: 5px;
  align-self: center;
  background-color: ${({ theme }) => theme.colors.secondary};
`;