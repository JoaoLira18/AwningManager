import styled from "styled-components/native";
import { ActivityIndicator, FlatList, RefreshControl } from "react-native";
import { memo, useEffect, useRef, useState } from "react";

import { useTheme } from "shared/global/zustand/useTheme";
import { ClientSummaryType } from "../repositories/types";
import { Empty, AppText, AppLoad } from "@components/index";
import { listenClients, loadInitialClients, loadMoreClients, searchClientsByPrefix } from "../repositories";

interface ClientsListProp {
    search: string,
    showViewButton?: boolean,
    showRefreshControl?: boolean,
    onPress: (val: ClientSummaryType) => void
}

const listLimit = 20

export const ClientsList = memo(({ showViewButton = true, showRefreshControl = true, onPress, search }: ClientsListProp) => {
    const { theme } = useTheme();
    const [loading, setLoading] = useState(true);
    const [hasMore, setHasMore] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [clientsList, setClientsList] = useState<ClientSummaryType[] | []>([]);

    const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (searchTimeout.current) clearTimeout(searchTimeout.current);

        searchTimeout.current = setTimeout(() => {
            if (!search.trim()) {
                getClients()
            } else {
                searchClientsByPrefix(search)
                    .then(setClientsList)
                    .catch((err) => console.log("Couldn't find the user, error: " + err))
            }
        }, 400);
    }, [search]);

    const onRefresh = () => {
        setRefreshing(true);
        getClients()
    };

    const getClients = async () => {
        setLoading(true);
        setHasMore(true);

        try {
            const data = await loadInitialClients();
            setClientsList(data);

            if (data.length < listLimit) {
                setHasMore(false);
            }
        } catch (err) {
            console.log("Error getting clients:", err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const loadMore = async () => {
        if (loadingMore || search.trim() || !hasMore) return;

        setLoadingMore(true);

        try {
            const data = await loadMoreClients();

            if (data.length === 0) {
                setHasMore(false);
                return;
            }

            setClientsList(prev => [...prev, ...data]);

            if (data.length < listLimit) {
                setHasMore(false);
            }
        } catch (err) {
            console.log("Error loading more clients:", err);
        } finally {
            setLoadingMore(false);
        }
    };

    return loading
        ? <AppLoad />
        : <FlatList
            data={clientsList}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => {
                return <ClientRow onPress={() => onPress(item)}>
                    <ClientInfo>
                        <ClientName>{item.name}</ClientName>
                        <ClientPhone>{item.phone}</ClientPhone>
                    </ClientInfo>
                    {
                        showViewButton && <ViewButton>
                            <AppText tKey="view" color="onSurfaceVariant" weight="bold" size="sm" />
                        </ViewButton>
                    }
                </ClientRow>
            }}
            onEndReached={loadMore}
            onEndReachedThreshold={0.4}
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
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
                loadingMore ? <ActivityIndicator color={'gray'} /> : null
            }
            ListEmptyComponent={
                <Empty emptyText="clients_not_found" />
            }
        />
})

const ClientRow = styled.TouchableOpacity`
  min-height: 72px;
  padding: 12px 16px;
  margin-bottom: 5px;
  align-items: center;
  flex-direction: row;
  border-radius: 12px;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const ClientInfo = styled.View`
  flex-direction: column;
  justify-content: center;
`;

const ClientName = styled.Text`
  font-weight: 500;
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.onSurface};
`;

const ClientPhone = styled.Text`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.secondary};
`;

const ViewButton = styled.View`
  padding: 6px 12px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.surfaceVariant};
`;