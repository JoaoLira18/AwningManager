import { memo, useState } from "react";
import styled from "styled-components/native";

import { OrderStatusEnum } from "../types";
import { AppText } from "@components/appText";
import { Icon } from "@components/index";
import { useTheme } from "shared/global/zustand/useTheme";
import { useModal } from "shared/global/zustand/useModal";
import { useToast } from "shared/global/zustand/useToast";
import { InputAlert } from "@components/inputAlert";
import { deleteFilesFromFirebase, getOrderById, updateServiceOrder } from "../repositories";
import { ChooseOption } from "@components/chooseOption";
import { UserRoleEnum, useUserStore } from "shared/global/zustand/useUserStore";
import { CreateServiceOrder, OrdersSummaryType } from "../repositories/types";

interface OrderListItem {
    item: OrdersSummaryType,
    onPress: (val: OrdersSummaryType) => void,
    onEdit?: (orderId: string) => void,
}

export const OrderListItem = memo(({ item, onPress, onEdit }: OrderListItem) => {
    const { user } = useUserStore()
    const { setToast } = useToast()
    const { showModal, hideModal } = useModal()
    const { theme: { colors } } = useTheme()

    const [status, setStatus] = useState(item.status)
    const [modalVisible, setModalVisible] = useState(false)

    const date = new Date(Number(item.createdAt.seconds) * 1000).toLocaleDateString()
    const finishedDate = new Date(Number(item?.finishedAt?.seconds ?? 0) * 1000).toLocaleDateString()

    const updateOrder = (status: OrderStatusEnum, newServicePrice?: string) => {
        const newOrderItems: Partial<CreateServiceOrder> = { status }

        if (newServicePrice && Number(newServicePrice) > 0) {
            newOrderItems.servicePrice = newServicePrice;
        }

        updateServiceOrder(item.id, newOrderItems)
            .then(() => {
                setStatus(status)
            })
            .catch(() => setToast("error", "status_not_updated"))
    }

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
                return colors.green
        }
    }

    const handleDeleteFiles = async () => {
        try {
            const orders = await getOrderById(item.id)
            if (orders.imagesUrl?.paths) {
                deleteFilesFromFirebase(orders.imagesUrl?.paths)
            }

            if (orders.file) {
                deleteFilesFromFirebase([orders.file?.path])
            }

            setToast('success', "images_and_files_erased")
        } catch (error) {
            setToast('error', "could_not_erase_images")
        }
    }

    const handleConcludingOrder = () => {
        return <InputAlert
            visible={modalVisible}
            onCancel={() => setModalVisible(false)}
            onConfirm={(value) => {
                handleDeleteFiles()
                updateOrder(OrderStatusEnum.CONCLUDED, value)
                setModalVisible(false)
            }}
        />
    }

    return (
        <OrderRow
            onPress={() => onPress(item)}
            onLongPress={() => user.role === UserRoleEnum.ADMIN
                ? showModal(
                    <ChooseOption
                        selected={status}
                        setItem={(item) => {
                            if (status === OrderStatusEnum.CONCLUDED) return
                            item == OrderStatusEnum.CONCLUDED
                                ? setModalVisible(true)
                                : updateOrder(item as OrderStatusEnum)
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
                {
                    item.status !== OrderStatusEnum.CONCLUDED
                        ? <AppText tKey={"order_date"} values={{ "date": date }} color="secondary" size="sm" />
                        : <AppText
                            size="sm"
                            color="secondary"
                            tKey={"concluded_in"}
                            values={{ "date": finishedDate }}
                        />
                }
                <Row>
                    <StatusCircle color={handleStatusColor()} />
                    <AppText tKey={status} size="sm" color="secondary" weight="bold" />
                </Row>
            </OrderInfo>
            {
                (onEdit && status !== OrderStatusEnum.CONCLUDED) &&
                <ItemEditButton onPress={() => onEdit(item.id)} hitSlop={15}>
                    <Icon name="edit" lib="feather" size={18} color="primary" />
                </ItemEditButton>
            }

            {
                modalVisible && handleConcludingOrder()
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

const ItemEditButton = styled.TouchableOpacity`
  top: 5px;
  right: 5px;
  z-index: 2;
  padding: 8px;
  position: absolute;
  align-items: center;
  justify-content: center;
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