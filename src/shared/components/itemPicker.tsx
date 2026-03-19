import Animated, {
    withTiming,
    interpolate,
    Extrapolation,
    useSharedValue,
    useAnimatedStyle,
} from "react-native-reanimated";
import React, { useState } from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";

import { Icon } from "./icon";
import { AppText } from "./appText";
import styled from "styled-components/native";
import { useTheme } from "shared/global/zustand/useTheme";
import { OrderStatusEnum } from "@features/orders/types";

type SelectorButtonProps = {
    text?: string
    label?: string
    error?: boolean
    search?: boolean
    iconLib?: string
    iconName?: string
    disabled?: boolean
    onPress?: () => void
    selectedItem: { name: string };
    listItems: { name: string }[]
    setSelectedItem: (event: any) => void
}

const { width } = Dimensions.get('window');

export const ItemPicker = ({ listItems, text, setSelectedItem, selectedItem, label, search, error = false, disabled, onPress }: SelectorButtonProps) => {

    const { theme: { colors } } = useTheme()
    const [expanded, setExpanded] = useState(false)

    const animateHeight = useSharedValue(0)

    const animatedStyle = useAnimatedStyle(() => ({
        height: interpolate(animateHeight.value, [0, 1], [0, listItems.length * 45], Extrapolation.CLAMP),
        width: (width * 0.60),
        backgroundColor: (colors.surface),
    }))

    const startHeightAnimation = () => {
        setExpanded(!expanded)
        if (animateHeight.value == 0) {
            animateHeight.value = withTiming(1, { duration: 300 });
            return
        }
        animateHeight.value = withTiming(0, { duration: 300 });
    }

    const handleStatusColor = (status: string) => {
        switch (status) {
            case OrderStatusEnum.CANCELLED:
                return colors.red
            case OrderStatusEnum.CONCLUDED:
                return colors.black
            case OrderStatusEnum.IN_PROGRESS:
                return colors.green
            case OrderStatusEnum.WAITING_PAYMENT:
                return colors.yellow
            default:
                return colors.green
        }
    }

    return (
        <View>
            {label && <AppText tKey={label} style={{ fontWeight: 'bold' }} />}
            <TouchableOpacity
                disabled={disabled}
                onPress={() => startHeightAnimation()}
                style={[styles.touchable, { backgroundColor: colors.surface, borderColor: error ? colors.error : colors.surfaceVariant }]}
            >
                <View style={styles.wrapper}>
                    {
                        selectedItem.name !== 'all' &&
                        <StatusCircle color={handleStatusColor(selectedItem.name)} />
                    }
                    <AppText style={{ fontSize: 16 }} tKey={selectedItem.name || text} color={selectedItem ? 'onSurface' : 'secondary'} />
                </View>
                <Icon name={expanded ? "keyboard-arrow-up" : "keyboard-arrow-down"} lib="materialicons" />
            </TouchableOpacity>
            <Animated.View
                style={[styles.animateView, animatedStyle,
                {
                    borderColor: colors.surfaceVariant,
                    borderWidth: expanded ? 1 : 0
                }]}
            >
                {
                    listItems.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[styles.touchableItem, {
                                    backgroundColor: item.name == selectedItem.name ? colors.surfaceVariant : colors.surface
                                }]}
                                onPress={() => {
                                    setSelectedItem(item)
                                    startHeightAnimation()
                                    onPress?.()
                                }}
                            >
                                {
                                    item.name !== 'all' &&
                                    <StatusCircle color={handleStatusColor(item.name)} />
                                }
                                <AppText tKey={item.name} />
                            </TouchableOpacity>
                        )
                    })
                }
            </Animated.View>
        </View>
    )
}

const StatusCircle = styled.View<{ color: string }>`
    width: 10px;
    height: 10px;
    margin-right: 5px;
    border-radius: 10px;
    background-color: ${({ color }) => color};
`;

const styles = StyleSheet.create({
    touchable: {
        height: 40,
        padding: 5,
        borderWidth: 1,
        borderRadius: 8,
        maxWidth: '70%',
        marginBottom: 10,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 2,
    },
    touchableItem: {
        height: 45,
        width: '100%',
        borderRadius: 5,
        paddingLeft: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    animateView: {
        top: 42,
        zIndex: 5,
        width: '50%',
        borderRadius: 5,
        overflow: 'hidden',
        position: 'absolute',
        // justifyContent: "space-evenly"
    },
    flatList: {
        padding: 5,
        width: '100%',
    },
    footerList: {
        padding: 10,
    },
});