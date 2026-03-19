import { useEffect, useRef, useState } from "react"
import { ActivityIndicator, FlatList, RefreshControl } from "react-native"

import { OrderListItem } from "./orderListItem"
import { OrderStatusFilterEnum } from "../types"
import { AppLoad, Empty } from "@components/index"
import { useTheme } from "shared/global/zustand/useTheme"
import { OrdersSummaryType } from "../repositories/types"
import { UserRoleEnum, useUserStore } from "shared/global/zustand/useUserStore"
import { loadInitialOrders, loadMoreOrders, searchOrdersByPrefix } from "../repositories"

interface OrdersListType {
    search: string
    showViewButton?: boolean
    showRefreshControl?: boolean
    selectedStatus?: OrderStatusFilterEnum
    onPress: (val: OrdersSummaryType) => void
}

const listLimit = 20

export const OrdersList = ({ onPress, search, showRefreshControl = true, showViewButton = true, selectedStatus = OrderStatusFilterEnum.IN_PROGRESS }: OrdersListType) => {

    const { theme } = useTheme();
    const { user } = useUserStore();

    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [ordersList, setOrdersList] = useState<OrdersSummaryType[] | []>([]);

    const searchTimeout = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (searchTimeout.current) clearTimeout(searchTimeout.current);

        searchTimeout.current = setTimeout(() => {
            if (!search.trim()) {
                getOrders()
            } else {
                searchOrdersByPrefix(search, selectedStatus)
                    .then((orders) => setOrdersList(orders))
                    .catch((err) => console.log("Couldn't find the client, error: " + err))
            }
        }, 400);
    }, [search, selectedStatus]);

    const onRefresh = () => {
        setRefreshing(true);
        getOrders()
    };

    const getOrders = async () => {
        setLoading(true);
        setHasMore(true);

        try {
            const data = await loadInitialOrders(selectedStatus);
            const filteredList = data.filter((item) => item.salesman.name === user.name)
            const dataValidated = UserRoleEnum.ADMIN ? data : filteredList
            user.role === UserRoleEnum.ADMIN ? setOrdersList(data) : setOrdersList(filteredList)

            if (dataValidated.length < listLimit) {
                setHasMore(false);
            }
        } catch (error) {
            console.log("Error getting orders:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }

    const loadMore = async () => {
        if (loadingMore || search.trim() || !hasMore) return;

        setLoadingMore(true);

        try {
            const data = await loadMoreOrders(selectedStatus);

            if (data.length === 0) {
                setHasMore(false);
                return;
            }

            setOrdersList(prev => [...prev, ...data]);

            if (data.length < listLimit) {
                setHasMore(false);
            }
        } catch (err) {
            console.log("Error loading more orders:", err);
        } finally {
            setLoadingMore(false);
        }
    };

    return loading
        ? <AppLoad />
        : <FlatList
            showsVerticalScrollIndicator={false}
            data={ordersList}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
                <OrderListItem
                    key={index}
                    item={item}
                    onPress={onPress}
                    showViewButton={showViewButton}
                />
            )}
            onEndReached={loadMore}
            onEndReachedThreshold={0.4}
            contentContainerStyle={{ paddingBottom: 60 }}
            ListEmptyComponent={
                <Empty emptyText="orders_not_found" />
            }
            ListFooterComponent={
                loadingMore ? <ActivityIndicator color={'gray'} /> : null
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
