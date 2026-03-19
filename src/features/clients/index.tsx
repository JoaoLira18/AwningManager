import React, { useState } from "react";
import styled from "styled-components/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ClientsList } from "./components/clientsList";
import { StackParamList } from "../../shared/navigation/types";
import { StackScreenProps } from "@react-navigation/stack";
import { FluctuantButton, Search } from "@components/index";

type ClientProps = StackScreenProps<StackParamList, "Clients">;

export const Clients = ({ navigation }: ClientProps) => {
  const insets = useSafeAreaInsets()
  const [search, setSearch] = useState("");

  return (
    <Container>
      <Search
        search={search}
        setSearch={setSearch}
        placeholder="search_clients"
        style={{ marginBottom: 10, marginTop: insets.top }}
      />
      <ClientsList
        search={search}
        onPress={(item) => navigation.navigate("ClientDetails", { id: item.id })}
      />
      <FluctuantButton
        text={"add"}
        iconName={"plus"}
        onPress={() => navigation.navigate("AddClient", {})}
      />
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  padding: 8px 12px 0px 12px;
  background-color: ${({ theme }) => theme.colors.background};
`;