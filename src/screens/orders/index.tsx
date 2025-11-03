import React, { useState } from "react";
import styled from "styled-components/native";
import { StackScreenProps } from "@react-navigation/stack";

import { StackParamList } from "navigation/types";
import { FluctuantButton, Search } from "@components/index";
import { OrdersList } from "./components/ordersList";
import { OrdersSummaryType } from "./repositories/types";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type OrdersProps = StackScreenProps<StackParamList, "Orders">;

export const Orders = ({ navigation }: OrdersProps) => {
    const insets = useSafeAreaInsets()
    const [search, setSearch] = useState("");

    return (
        <Container>
            <Search search={search} placeholder={"search_clients"} setSearch={setSearch} style={{ marginBottom: 20, marginTop: insets.top }} />
            <OrdersList
                search={search}
                onPress={(val: OrdersSummaryType) => navigation.navigate("OrderDetails", { id: val.id })}
            />
            <FluctuantButton
                iconName={"plus"}
                text={"new_order"}
                onPress={() => navigation.navigate("NewServiceOrder")}
            />
        </Container>
    );
};

const Container = styled.View`
  flex: 1;
  padding: 8px 12px 0px 12px;
  background-color: ${({ theme }) => theme.colors.background};
`;