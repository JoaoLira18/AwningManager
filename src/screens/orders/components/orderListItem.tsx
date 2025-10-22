import { memo, useState } from "react";
import styled from "styled-components/native";

import { OrderStatusEnum } from "../types";
import { AppText } from "@components/appText";
import { useTheme } from "global/zustand/useTheme";
import { useModal } from "global/zustand/useModal";
import { useToast } from "global/zustand/useToast";
import { updateServiceOrder } from "../repositories";
import { ChooseOption } from "@components/chooseOption";
import { OrdersSummaryType } from "../repositories/types";
import { UserRoleEnum, useUserStore } from "global/zustand/useUserStore";

interface OrderListItem {
    item: OrdersSummaryType,
    showViewButton: boolean,
    onPress: (val: OrdersSummaryType) => void,
}

export const OrderListItem = memo(({ item, onPress, showViewButton }: OrderListItem) => {
    const { user } = useUserStore()
    const { setToast } = useToast()
    const { showModal } = useModal()
    const { theme: { colors } } = useTheme()

    const [status, setStatus] = useState(item.status)

    const date = new Date(Number(item.createdAt.seconds) * 1000).toLocaleDateString()

    const handleStatusColor = () => {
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
                return colors.error
        }
    }

    const updateOrderStatus = (status: OrderStatusEnum) => {
        updateServiceOrder(item.id, { status })
            .then(() => {
                setToast("success", "status_updated")
            })
            .catch(() => setToast("error", "status_not_updated"))
    }

    return (
        <OrderRow
            onPress={() => onPress(item)}
            onLongPress={() => user.role === UserRoleEnum.ADMIN
                ? showModal(
                    <ChooseOption
                        selected={status}
                        setItem={(item) => {
                            status !== OrderStatusEnum.CONCLUDED && setStatus(item as OrderStatusEnum)
                            updateOrderStatus(item as OrderStatusEnum)
                        }}
                        title={"update_order_status"}
                        items={[
                            OrderStatusEnum.IN_PROGRESS,
                            OrderStatusEnum.WAITING_PAYMENT,
                            OrderStatusEnum.CANCELLED,
                            OrderStatusEnum.CONCLUDED,
                        ]}
                    />
                )
                : <></>
            }
        >
            <OrderInfo>
                <AppText tKey={"client_value"} values={{ "name": item.clientName }} />
                <AppText tKey={"order_date"} values={{ "date": date }} color="secondary" size="sm" />
                <Row>
                    <StatusCircle color={handleStatusColor()} />
                    <AppText tKey={status} size="sm" color="secondary" weight="bold" />
                </Row>
            </OrderInfo>
            {
                showViewButton &&
                <ViewButton>
                    <AppText tKey={"view"} color="onSurfaceVariant" size="sm" weight="bold" />
                </ViewButton>
            }
        </OrderRow>
    )
})

const OrderRow = styled.TouchableOpacity`
  min-height: 72px;
  padding: 12px 16px;
  margin-bottom: 5px;
  flex-direction: row;
  align-items: center;
  border-radius: 12px;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const OrderInfo = styled.View`
  flex: 1;
`;

const ViewButton = styled.View`
  padding: 6px 12px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.surfaceVariant};
`;

const Row = styled.View`
    align-items: center;
    flex-direction: row;
`;

const StatusCircle = styled.View<{ color: string }>`
    width: 10px;
    height: 10px;
    margin-right: 5px;
    border-radius: 10px;
    background-color: ${({ color }) => color};
`;