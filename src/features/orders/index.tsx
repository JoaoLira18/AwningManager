import React, { useState } from "react";
import styled from "styled-components/native";
import { StackScreenProps } from "@react-navigation/stack";

import { OrderStatusFilterEnum } from "./types";
import { StackParamList } from "shared/navigation/types";
import { OrdersList } from "./components/ordersList";
import { OrdersSummaryType } from "./repositories/types";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FluctuantButton, ItemPicker, Search } from "@components/index";

type OrdersProps = StackScreenProps<StackParamList, "Orders">;

export const Orders = ({ navigation }: OrdersProps) => {
    const insets = useSafeAreaInsets()
    const [search, setSearch] = useState("");
    const [selectedStatus, setSelectedStatus] = useState<{ name: OrderStatusFilterEnum }>({ name: OrderStatusFilterEnum.IN_PROGRESS });

    return (
        <Container>
            <Search search={search} placeholder={"search_clients"} setSearch={setSearch} style={{ marginBottom: 10, marginTop: insets.top }} />
            <ItemPicker
                listItems={[
                    { name: OrderStatusFilterEnum.ALL },
                    { name: OrderStatusFilterEnum.CONCLUDED },
                    { name: OrderStatusFilterEnum.CANCELLED },
                    { name: OrderStatusFilterEnum.IN_PROGRESS },
                    { name: OrderStatusFilterEnum.WAITING_PAYMENT }
                ]}
                selectedItem={selectedStatus}
                setSelectedItem={(item) => setSelectedStatus(item)}
            />
            <OrdersList
                search={search}
                selectedStatus={selectedStatus.name}
                onPress={(val: OrdersSummaryType) => navigation.navigate("OrderDetails", { id: val.id })}
                onEdit={(orderId: string) => navigation.navigate("NewServiceOrder", { orderId })}
            />
            <FluctuantButton
                iconName={"plus"}
                text={"new_order"}
                onPress={() => navigation.navigate("NewServiceOrder", {})}
            />
        </Container>
    );
};

const Container = styled.View`
  flex: 1;
  padding: 8px 12px 0px 12px;
  background-color: ${({ theme }) => theme.colors.background};
`;