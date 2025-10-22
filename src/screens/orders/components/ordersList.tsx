import styled from "styled-components/native"
import { useEffect, useRef, useState } from "react"
import { FlatList, RefreshControl } from "react-native"

import { useTheme } from "global/zustand/useTheme"
import { OrdersSummaryType } from "../repositories/types"
import { AppLoad, AppText, Empty, Search } from "@components/index"
import { UserRoleEnum, useUserStore } from "global/zustand/useUserStore"
import { listenOrders, loadInitialOrders, searchOrdersByPrefix } from "../repositories"
import { OrderListItem } from "./orderListItem"

interface OrdersListType {
    search: string
    showViewButton?: boolean
    showRefreshControl?: boolean
    onPress: (val: OrdersSummaryType) => void
}

export const OrdersList = ({ onPress, search, showRefreshControl = true, showViewButton = true }: OrdersListType) => {

    const { theme } = useTheme()
    const { user } = useUserStore()

    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false);
    const [ordersList, setOrdersList] = useState<OrdersSummaryType[] | []>([]);

    const onRefresh = () => {
        setRefreshing(true);
        getOrders(false)
    };

    const searchTimeout = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const unSub = listenOrders((orders) => {
            setOrdersList(orders)
        })
        return unSub
    }, [])

    useEffect(() => {
        if (searchTimeout.current) clearTimeout(searchTimeout.current);

        searchTimeout.current = setTimeout(() => {
            if (search.trim() === "") {
                getOrders(false)
            } else {
                searchOrders()
            }
        }, 400);
    }, [search]);

    const searchOrders = () => {
        searchOrdersByPrefix(search)
            .then((orders) => setOrdersList(orders))
            .catch((err) => console.log("Couldn't find the client, error: " + err))
    }

    const getOrders = (load: boolean = true) => {
        load && setLoading(true)
        loadInitialOrders()
            .then((data) => {
                const filteredList = data.filter((item) => item.salesman.name === user.name)
                user.role === UserRoleEnum.ADMIN ? setOrdersList(data) : setOrdersList(filteredList)
            })
            .catch((err) => console.log("Error getting the clients"))
            .finally(() => { setRefreshing(false), setLoading(false) })
    }

    return loading
        ? <AppLoad />
        : <FlatList
            showsVerticalScrollIndicator={false}
            data={ordersList}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <OrderListItem
                    item={item}
                    onPress={onPress}
                    showViewButton={showViewButton}
                />
            )}
            contentContainerStyle={{ paddingBottom: 60 }}
            ListEmptyComponent={
                <Empty emptyText="orders_not_found" />
            }
            refreshControl={
                showRefreshControl
                    ? <RefreshControl
                        onRefresh={onRefresh}
                        refreshing={refreshing}
                        colors={[theme.colors.onBackground]}
                        tintColor={theme.colors.onBackground}
                    />
                    : undefined
            }
        />
}

const OrderRow = styled.TouchableOpacity`
  min-height: 72px;
  padding: 12px 16px;
  margin-bottom: 5px;
  flex-direction: row;
  align-items: center;
  border-radius: 12px;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const OrderInfo = styled.View`
  flex: 1;
`;

const ViewButton = styled.View`
  padding: 6px 12px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.surfaceVariant};
`;
