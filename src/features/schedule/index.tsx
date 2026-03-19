import React, { useState } from "react";
import styled from "styled-components/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Search } from "@components/search";
import { ScheduleList } from "./components/scheduleList";
import { StackParamList } from "../../shared/navigation/types";
import { StackScreenProps } from "@react-navigation/stack";
import { FluctuantButton } from "@components/fluctuantButton";

type NewScheduleProps = StackScreenProps<StackParamList, "Schedules">;

export const Schedules = ({ navigation }: NewScheduleProps) => {

    const insets = useSafeAreaInsets()
    const [search, setSearch] = useState("")

    return (
        <Container>
            <Search
                search={search}
                setSearch={setSearch}
                placeholder="search_clients"
                style={{ marginBottom: 10, marginTop: insets.top }}
            />
            <ScheduleList
                search={search}
                onPress={(val: any) => { }}
            />
            <FluctuantButton
                text={"add_schedule"}
                iconName={"calendar"}
                iconLib={"fontawesome"}
                onPress={() => navigation.navigate("NewSchedule")}
            />
        </Container>
    );
}

const Container = styled.View`
    flex: 1;
    padding: 10px;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }) => theme.colors.background};
`;

const Title = styled.Text`
  color: ${({ theme }) => theme.colors.onSurface};
`