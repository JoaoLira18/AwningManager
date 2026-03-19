import { t } from "i18next";
import styled from "styled-components/native";
import * as MediaLibrary from "expo-media-library"
import { RouteProp } from "@react-navigation/native";
import * as FileSystem from "expo-file-system/legacy";
import ImageViewing from "react-native-image-viewing";
import React, { memo, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Linking, Alert, View, KeyboardAvoidingView } from "react-native";

import { OrderStatusEnum } from "../types";
import { AwningEnum } from "./awningModule";
import { StackParamList } from "shared/navigation/types";
import { OrderType } from "../repositories/types";
import { useToast } from '../../../shared/global/zustand/useToast';
import { AppLoad, AppText, GoBack, Icon } from "@components/index";
import { getOrderById, updateServiceOrder } from "../repositories";
import { calculateSupports } from "shared/services/helper";

type OrderDetailsRouteProp = RouteProp<StackParamList, "OrderDetails">;

type Props = {
    route: OrderDetailsRouteProp;
};

export const OrderDetails = memo(({ route: { params: { id } } }: Props) => {

    const { setToast } = useToast()

    const [visible, setVisible] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [loading, setLoading] = useState(true)
    const [orderDetails, setOrderDetails] = useState<OrderType>()
    const [imageLoad, setImageLoad] = useState<Record<number, boolean>>({});

    const [isEditing, setIsEditing] = useState(false);
    const [notes, setNotes] = useState(orderDetails?.notes ?? "");

    useEffect(() => {
        getOrderById(id)
            .then((order) => [setOrderDetails(order), setNotes(order.notes ?? "")])
            .catch((err) => console.log(err))
            .finally(() => setLoading(false))
    }, [])

    const InformationRow = ({ text, value }: { text: string, value: string }) => {
        return <InfoRow>
            <AppText tKey={text} color="secondary" size="sm" />
            <AppText tKey={value} color="secondary" size="sm" />
        </InfoRow>
    }

    const formatDate = (seconds: number) => {
        const date = new Date(seconds * 1000);

        const formatted = date.toLocaleDateString("pt-BR", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        return formatted
    }

    const updateOrderNotes = () => {
        setIsEditing(false)
        updateServiceOrder(orderDetails!?.id, { notes })
            .then()
            .catch(() => {
                setNotes(orderDetails?.notes ?? "")
                setToast("error", "notes_not_updated")
            })
    }

    const downloadImage = async (imageUrl: string) => {
        try {
            const { status } = await MediaLibrary.requestPermissionsAsync()
            if (status !== "granted") return

            const fileUri = `${FileSystem.documentDirectory}/image_${Date.now()}.jpg`

            const downloadResumable = FileSystem.createDownloadResumable(
                imageUrl,
                fileUri
            )

            const result = await downloadResumable.downloadAsync()

            if (!result || !result.uri) {
                throw new Error("Download failed")
            }

            await MediaLibrary.saveToLibraryAsync(result.uri)
            Alert.alert("Success", "Image saved to gallery!") // TODO
        } catch (err) {
            console.log("Download error:", err)
            Alert.alert("Error", "Could not download image.") //TODO
        }
    }

    return (
        loading
            ? <AppLoad />
            : <KeyboardAvoidingView style={{ flex: 1 }}>
                <Container>
                    <Header>
                        <GoBack />
                        <AppText tKey={"order_details"} weight="bold" size="lg" />
                    </Header>
                    <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
                        <AppText
                            size="lg"
                            weight="bold"
                            tKey={"client_info"}
                            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                        />
                        <ClientInfo>
                            <AppText tKey={orderDetails?.client.name} />
                            <AppText tKey={orderDetails?.client.phone} color="secondary" />
                        </ClientInfo>

                        <AppText
                            size="lg"
                            weight="bold"
                            tKey={"order_details"}
                            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                        />
                        <InfoGrid>
                            <InformationRow text={"date"} value={formatDate(orderDetails?.createdAt.seconds || 0)} />
                            {
                                orderDetails?.status === OrderStatusEnum.CONCLUDED &&
                                <InformationRow text={"conclusion_date"} value={formatDate(orderDetails?.finishedAt?.seconds || 0)} />
                            }
                            <InformationRow text={"status"} value={orderDetails?.status as string} />
                            <InformationRow text={"salesman"} value={orderDetails?.salesman?.name || ""} />
                        </InfoGrid>

                        <InfoGrid>
                            {
                                orderDetails?.awnings?.map((item, index) => {
                                    const { supports, spacing } = calculateSupports(Number(item.width))
                                    return <Wrapper key={index}>
                                        <AppText
                                            size="lg"
                                            weight="bold"
                                            tKey={"awning_specification"}
                                            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                                        />
                                        <InformationWrapper key={item.id}>
                                            <InformationRow text={"type"} value={item.awningType.firstParam} />
                                            {
                                                item.awningType.secondParam &&
                                                <InformationRow text={"model"} value={item.awningType.secondParam} />
                                            }
                                            {
                                                item.awningType.thirdParam &&
                                                <InformationRow text={"operation"} value={item.awningType.thirdParam} />
                                            }
                                            <InformationRow text={"width"} value={item.width + "(cm)"} />
                                            <InformationRow text={"height"} value={item.height + "(cm)"} />
                                            {
                                                item.awningType.firstParam === AwningEnum.POLYCARBONATE &&
                                                <>
                                                    <InformationRow text={"num_of_supports"} value={String(supports.min)} />
                                                    <InformationRow text={"spacing"} value={String(spacing.min + "(cm)")} />
                                                </>
                                            }
                                            {
                                                item.awningType.firstParam === AwningEnum.CURTAIN &&
                                                <>
                                                    <InformationRow
                                                        text={"curtain_sections"}
                                                        value={String((Number(item.width) / 130).toFixed(2))}
                                                    />
                                                </>
                                            }
                                        </InformationWrapper>
                                    </Wrapper>
                                }
                                )
                            }
                            <InformationRow text={"price"} value={"R$" + orderDetails?.servicePrice || ""} />
                        </InfoGrid>

                        <View style={{ flexDirection: 'row', alignItems: "center", flex: 1, justifyContent: "center", gap: 10, paddingVertical: 15 }}>
                            <AppText
                                size="lg"
                                weight="bold"
                                tKey={"notes"}
                                style={{ textAlign: 'center' }}
                            />
                            <TouchableEdit onPress={() => { setIsEditing(true), setNotes(orderDetails?.notes ?? "") }} hitSlop={20}>
                                <Icon name="edit" />
                            </TouchableEdit>
                        </View>
                        {
                            isEditing
                                ? <>
                                    <StyledTextArea
                                        multiline
                                        value={notes}
                                        onChangeText={setNotes}
                                        placeholder={t("enter_additional_notes")}
                                    />
                                    <View style={{ flexDirection: 'row', justifyContent: "center", gap: 10 }}>
                                        <Button onPress={() => {
                                            setIsEditing(false)
                                            setNotes(orderDetails?.notes ?? "")
                                        }}>
                                            <AppText tKey={"cancel"} size="md" color="onPrimary" weight="bold" />
                                        </Button>
                                        <Button onPress={() => updateOrderNotes()}>
                                            <AppText tKey={"save"} size="md" color="onPrimary" weight="bold" />
                                        </Button>
                                    </View>
                                </>
                                : notes.length > 0
                                    ? <AppText
                                        tKey={notes}
                                        style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 12 }}
                                    />
                                    : <AppText
                                        color="secondary"
                                        tKey={"without_notes"}
                                        style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 12, textAlign: "center" }}
                                    />
                        }
                        <AppText
                            size="lg"
                            weight="bold"
                            tKey={"attachments"}
                            style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                        />
                        {
                            (!orderDetails?.file?.uri && orderDetails?.imagesUrl?.urls?.length == 0) &&
                            <AppText
                                color="outline"
                                tKey="without_attachments"
                                style={{ alignSelf: "center", padding: 10 }}
                            />
                        }
                        {
                            orderDetails?.file?.uri &&
                            <Document onPress={() => Linking.openURL(orderDetails.file?.uri || "")}>
                                <Icon name={"file-download"} lib="fontawesome5" size={28} />
                                <AppText tKey={orderDetails?.file?.name} />
                            </Document>
                        }
                        <ImagesWrapper>
                            {
                                orderDetails?.imagesUrl?.urls?.map((item, index) => (
                                    <ImageContainer
                                        key={index}
                                        disabled={imageLoad[index]}
                                        onPress={() => {
                                            setVisible(true)
                                            setSelectedIndex(index)
                                        }}
                                    >
                                        {
                                            imageLoad[index]
                                                ? <AppLoad />
                                                : <DownloadButton hitSlop={15} onPress={() => downloadImage(item)}>
                                                    <Icon name="download" />
                                                </DownloadButton>
                                        }

                                        <ImageComp
                                            source={{ uri: item }}
                                            onLoadStart={() => setImageLoad((prev) => ({ ...prev, [index]: true }))}
                                            onLoadEnd={() => setImageLoad((prev) => ({ ...prev, [index]: false }))}
                                        />
                                    </ImageContainer>
                                ))
                            }
                        </ImagesWrapper>
                        <ImageViewing
                            visible={visible}
                            imageIndex={selectedIndex}
                            onRequestClose={() => setVisible(false)}
                            images={(orderDetails?.imagesUrl?.urls ?? []).map((uri) => ({ uri }))}
                        />
                    </ScrollView >
                </Container >
            </KeyboardAvoidingView>
    );
});

const Container = styled(SafeAreaView)`
  flex: 1;
  padding: 10px 0;
  background-color: ${({ theme }) => theme.colors.background};
`;

const ScrollView = styled.ScrollView`
    flex: 1;
    padding: 0 16px;
`;

const Header = styled.View`
  margin: 0 10px;
  flex-direction: row;
  align-items: center;
  margin-bottom: 10px;
  justify-content: center;
`;

const ClientInfo = styled.View`
  min-height: 72px;
  align-items: center;
  flex-direction: column;
  justify-content: center;
`;

const InfoGrid = styled.View``;

const InfoRow = styled.View`
  flex-direction: row;
  border-top-width: 1px;
  padding: 5px 12px 5px 12px;
  justify-content: space-between;
  border-top-color: ${({ theme }) => theme.colors.onBackground};
`;

const InformationWrapper = styled.View``;

const ImagesWrapper = styled.View`
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 10px;
    flex-direction: row;
    justify-content: flex-start;
`;

const ImageContainer = styled.TouchableOpacity`
    width: 48%;
    padding: 5px;
    height: 200px;
    border-width: 1px;
    border-radius: 10px;
    border-color: ${({ theme }) => theme.colors.outline};
`;

const ImageComp = styled.Image`
    flex: 1;
    border-radius: 10px;
`;

const Document = styled.TouchableOpacity`
    gap: 10px;
    width: 100%;
    padding: 16px;
    border-width: 1px;
    border-radius: 10px;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    border-color: ${({ theme }) => theme.colors.outline};
`;

const Wrapper = styled.View``;

const DownloadButton = styled.TouchableOpacity`
    top: 10px;
    right: 10px;
    z-index: 2;
    padding: 5px;
    position: absolute;
    border-radius: 4px;
    background-color: ${({ theme }) => theme.colors.onSurface};
`;

const TouchableEdit = styled.TouchableOpacity``;

const Button = styled.TouchableOpacity`
  width: 40%;
  height: 30px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const StyledTextArea = styled.TextInput.attrs(({ theme }) => ({
    placeholderTextColor: theme.colors.secondary,
}))`
  padding: 12px;
  min-height: 100px;
  border-radius: 8px;
  margin-bottom: 20px;
  color:${({ theme }) => theme.colors.onSurface};
  background-color: ${({ theme }) => theme.colors.surface};
`;