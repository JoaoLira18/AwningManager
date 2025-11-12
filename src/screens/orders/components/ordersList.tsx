import { useEffect, useRef, useState } from "react"
import { FlatList, RefreshControl } from "react-native"

import { OrderListItem } from "./orderListItem"
import { AppLoad, Empty } from "@components/index"
import { useTheme } from "global/zustand/useTheme"
import { OrdersSummaryType } from "../repositories/types"
import { UserRoleEnum, useUserStore } from "global/zustand/useUserStore"
import { listenOrders, loadInitialOrders, searchOrdersByPrefix } from "../repositories"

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
            const filteredList = orders.filter((item) => item.salesman.name === user.name)
            user.role === UserRoleEnum.ADMIN ? setOrdersList(orders.reverse()) : setOrdersList(filteredList.reverse())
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
                user.role === UserRoleEnum.ADMIN ? setOrdersList(data.reverse()) : setOrdersList(filteredList.reverse())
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
