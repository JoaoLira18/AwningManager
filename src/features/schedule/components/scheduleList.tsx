import { memo, useEffect, useRef, useState } from "react";
import styled from "styled-components/native";
import { FlatList, RefreshControl } from "react-native";

import { useTheme } from "shared/global/zustand/useTheme";
import { Empty, AppText, AppLoad } from "@components/index";

interface ScheduleListProps {
    search: string,
    onPress: (val: any) => void
}

export const ScheduleList = memo(({ onPress, search }: ScheduleListProps) => {
    const { theme } = useTheme()
    const [loading, setLoading] = useState(false)
    const [refreshing, setRefreshing] = useState(false);
    const [scheduleList, setScheduleList] = useState<any[]>([]);

    const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (searchTimeout.current) clearTimeout(searchTimeout.current);

        searchTimeout.current = setTimeout(() => {
            if (search.trim() === "") {
                getSchedules()
            } else {
                searchSchedules()
            }
        }, 400);
    }, [search]);

    const searchSchedules = () => {
        // searchClientsByPrefix(search)
        //     .then((clients) => setClientsList(clients))
        //     .catch((err) => console.log("Couldn't find the user, error: " + err))
    }

    const onRefresh = () => {
        setRefreshing(true);
        getSchedules()
    };

    const getSchedules = () => {
        // loadInitialSchedule()
        //     .then((data) => {
        //         setScheduleList(data)
        //     })
        //     .catch((err) => console.log("Error getting the clients: " + err))
        //     .finally(() => {
        //         loading && setRefreshing(false);
        //         refreshing && setLoading(false);
        //     })
    }

    return loading
        ? <AppLoad />
        : <FlatList
            data={scheduleList}
            keyExtractor={(item) => item.phone}
            renderItem={({ item }) => {
                return <></>
            }}
            refreshControl={
                <RefreshControl
                    onRefresh={onRefresh}
                    refreshing={refreshing}
                    colors={[theme.colors.onBackground]}
                    tintColor={theme.colors.onBackground}
                />
            }
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
                <Empty emptyText="schedules_not_found" />
            }
        />
})