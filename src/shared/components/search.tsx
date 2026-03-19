import { memo } from "react";
import { TextStyle } from "react-native";
import { Feather } from "@expo/vector-icons";
import styled from "styled-components/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "shared/global/zustand/useTheme";
import { useTranslation } from "react-i18next";

interface SearchProps {
    search: string,
    style?: TextStyle,
    placeholder: string,
    setSearch: (val: string) => void,
}

export const Search = memo(({ setSearch, search, style, placeholder }: SearchProps) => {
    const { theme } = useTheme()
    const { t } = useTranslation()

    return <SearchContainer style={style}>
        <Feather name="search" size={20} color={theme.colors.secondary} />
        <SearchInput
            value={search}
            onChangeText={setSearch}
            placeholder={t(placeholder)}
        />
    </SearchContainer>
})

const SearchContainer = styled.View`
  height: 48px;
  padding: 0 12px;
  border-radius: 8px;
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const SearchInput = styled.TextInput.attrs(({ theme }) => ({
    placeholderTextColor: theme.colors.secondary,
}))`
  flex: 1;
  font-size: 16px;
  margin-left: 8px;
  color: ${({ theme }) => theme.colors.onSurface};
`;