import React from "react";
import styled from "styled-components/native";
import { useTranslation } from "react-i18next";
import { Text, TextProps, TextStyle } from "react-native";

import { AppThemeType } from "../theme/styled"
import { useTheme } from "shared/global/zustand/useTheme";

type FontWeight = keyof AppThemeType["fontWeight"];
type FontSize = keyof AppThemeType["fontSizes"];

type AppTextProps = TextProps & {
    size?: FontSize;
    style?: TextStyle;
    weight?: FontWeight;
    translate?: boolean;
    tKey?: string | undefined;
    color?: keyof AppThemeType["colors"];
    values?: Record<string, string | number>;
};

export const AppText = ({
    style,
    values,
    children,
    tKey = "",
    size = "md",
    translate = true,
    weight = "regular",
    color = "onSurface",
    ...rest
}: AppTextProps) => {
    const { theme } = useTheme();
    const { t } = useTranslation();

    return (
        <StyledText
            {...rest}
            style={style}
            color={theme.colors[color]}
            size={theme.fontSizes[size]}
            weight={theme.fontWeight[weight]}
        >
            {
                translate
                    ? t(tKey, values)
                    : children
            }
        </StyledText>
    );
};

const StyledText = styled(Text) <{ color: string, size: string, weight: string }>`
  color: ${({ color }) => color};
  font-size: ${({ size }) => size};
  font-weight: ${({ weight }) => weight};
`;

