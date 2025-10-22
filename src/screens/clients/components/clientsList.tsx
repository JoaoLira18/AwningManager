import { memo, useEffect, useRef, useState } from "react";
import styled from "styled-components/native";
import { FlatList, RefreshControl } from "react-native";

import { ClientSummaryType } from "../repositories/types";
import { listenClients, loadInitialClients, searchClientsByPrefix } from "../repositories";
import { useTheme } from "global/zustand/useTheme";
import { Empty, AppText, AppLoad } from "@components/index";

interface ClientsListProp {
    search: string,
    showViewButton?: boolean,
    showRefreshControl?: boolean,
    onPress: (val: ClientSummaryType) => void
}

export const ClientsList = memo(({ showViewButton = true, showRefreshControl = true, onPress, search }: ClientsListProp) => {
    const { theme } = useTheme()
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false);
    const [clientsList, setClientsList] = useState<ClientSummaryType[] | []>([]);

    const searchTimeout = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const unSub = listenClients((clients) => {
            setClientsList(clients);
        });
        return () => unSub();
    }, []);

    useEffect(() => {
        if (searchTimeout.current) clearTimeout(searchTimeout.current);

        searchTimeout.current = setTimeout(() => {
            if (search.trim() === "") {
                getClients(false)
            } else {
                searchClient()
            }
        }, 400);
    }, [search]);

    const searchClient = () => {
        searchClientsByPrefix(search)
            .then((clients) => setClientsList(clients))
            .catch((err) => console.log("Couldn't find the user, error: " + err))
    }

    const onRefresh = () => {
        setRefreshing(true);
        getClients(false)
    };

    const getClients = (load: boolean = true) => {
        load && setLoading(true)
        loadInitialClients()
            .then((data) => {
                setClientsList(data)
            })
            .catch((err) => console.log("Error getting the clients: " + err))
            .finally(() => {
                setRefreshing(false);
                setLoading(false);
            })
    }

    return loading
        ? <AppLoad />
        : <FlatList
            data={clientsList}
            keyExtractor={(item) => item.phone}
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