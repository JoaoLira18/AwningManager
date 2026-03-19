import { FlatList } from "react-native";
import styled from "styled-components/native";
import { memo, useEffect, useState } from "react";

import { getUsers } from "../repositories";
import { UserType } from "../repositories/types";
import { useModal } from "shared/global/zustand/useModal";
import { AppText, AppLoad, Empty } from "@components/index";

interface SalesmanPickerProps {
    setSalesman: (salesman: UserType) => void
}

export const SalesmanPicker = memo(({ setSalesman }: SalesmanPickerProps) => {

    const [users, setUsers] = useState<UserType[] | []>([])
    const [loading, setLoading] = useState(true);

    const { hideModal } = useModal()

    useEffect(() => {
        getUsers()
            .then((users) => {
                setUsers(users)
            })
            .finally(() => {
                setLoading(false)
            })
    }, []);

    return <Container>
        <Line />
        <AppText tKey="select_salesman" size="xl" weight="bold" style={{ paddingVertical: 15, alignSelf: "center" }} />
        {
            loading
                ? <AppLoad />
                : <FlatList
                    data={users}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={({ item }) => {
                        return <UserRow onPress={() => {setSalesman(item), hideModal()}}>
                            <UserInfo>
                                <UserName>{item.name}</UserName>
                                <UserRole>{item.role.toLocaleUpperCase()}</UserRole>
                            </UserInfo>
                        </UserRow>
                    }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Empty emptyText="users_not_found" />
                    }
                />
        }
    </Container>
})

const Container = styled.View`
    width: 100%;
    height: 100%;
`;

const Line = styled.View`
  width: 50px;
  height: 5px;
  border-radius: 5px;
  align-self: center;
  background-color: ${({ theme }) => theme.colors.secondary};
`;

const UserRow = styled.TouchableOpacity`
  min-height: 72px;
  padding: 12px 16px;
  margin-bottom: 5px;
  align-items: center;
  flex-direction: row;
  border-radius: 12px;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const UserInfo = styled.View`
  flex-direction: column;
  justify-content: center;
`;

const UserName = styled.Text`
  font-weight: 500;
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.onSurface};
`;

const UserRole = styled.Text`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.secondary};
`;