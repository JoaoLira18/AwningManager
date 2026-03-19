import { memo, useState } from "react";
import styled from "styled-components/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useModal } from "shared/global/zustand/useModal";
import { Search, AppText } from "@components/index";
import { OrdersList } from "@features/orders/components/ordersList";
import { OrdersSummaryType } from "@features/orders/repositories/types";

interface ClientsPickerProps {
  setOrder: (order: OrdersSummaryType) => void
}

export const OrdersPicker = memo(({ setOrder }: ClientsPickerProps) => {

  const { hideModal } = useModal()

  const insets = useSafeAreaInsets()
  const [search, setSearch] = useState("")

  return <Container paddingBottom={insets.bottom}>
    <Line />
    <AppText tKey="select_order" size="xl" weight="bold" style={{ paddingVertical: 15, alignSelf: "center" }} />
    <Search search={search} placeholder={"search_clients"} setSearch={setSearch} style={{ marginBottom: 20 }} />
    <OrdersList
      search={search}
      showViewButton={false}
      showRefreshControl={false}
      onPress={(item) => {
        setOrder(item)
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