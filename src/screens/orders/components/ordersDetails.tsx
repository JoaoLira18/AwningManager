import styled from "styled-components/native";
import { RouteProp } from "@react-navigation/native";
import ImageViewing from "react-native-image-viewing";
import React, { memo, useEffect, useState } from "react";

import { getOrderById } from "../repositories";
import { StackParamList } from "navigation/types";
import { OrderType } from "../repositories/types";
import { AppLoad, AppText, GoBack, Icon } from "@components/index";
import { Linking } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type OrderDetailsRouteProp = RouteProp<StackParamList, "OrderDetails">;

type Props = {
    route: OrderDetailsRouteProp;
};

export const OrderDetails = memo(({ route: { params: { id } } }: Props) => {

    const [visible, setVisible] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [loading, setLoading] = useState(true)
    const [orderDetails, setOrderDetails] = useState<OrderType>()
    const [imageLoad, setImageLoad] = useState<Record<number, boolean>>({});

    useEffect(() => {
        getOrderById(id)
            .then((order) => setOrderDetails(order))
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

    return (
        loading
            ? <AppLoad />
            : <Container>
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
                        <AppText tKey={orderDetails?.client.name} translate={false} />
                        <AppText tKey={orderDetails?.client.phone} color="secondary" translate={false} />
                    </ClientInfo>

                    <AppText
                        size="lg"
                        weight="bold"
                        tKey={"order_details"}
                        style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                    />
                    <InfoGrid>
                        <InformationRow text={"date"} value={formatDate(orderDetails?.createdAt.seconds || 0)} />
                        <InformationRow text={"status"} value={orderDetails?.status as string} />
                        <InformationRow text={"salesman"} value={orderDetails?.salesman?.name || ""} />
                    </InfoGrid>

                    <InfoGrid>
                        {
                            orderDetails?.awnings?.map((item, index) =>
                                <Wrapper key={index}>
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
                                    </InformationWrapper>
                                </Wrapper>
                            )
                        }
                        <InformationRow text={"price"} value={"R$" + orderDetails?.servicePrice || ""} />
                    </InfoGrid>

                    <AppText
                        size="lg"
                        weight="bold"
                        tKey={"notes"}
                        style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                    />
                    {
                        orderDetails?.notes
                            ? <AppText
                                tKey={orderDetails?.notes}
                                style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 12 }}
                            />
                            : <AppText
                                color="outline"
                                tKey="without_notes"
                                style={{ alignSelf: "center", padding: 10 }}
                            />
                    }
                    <AppText
                        size="lg"
                        weight="bold"
                        tKey={"attachments"}
                        style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4, flex: 1, textAlign: "center" }}
                    />
                    {
                        (!orderDetails?.file?.uri && orderDetails?.imagesUrl?.length == 0) &&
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
                            orderDetails?.imagesUrl?.map((item, index) => (
                                <ImageContainer
                                    key={index}
                                    disabled={imageLoad[index]}
                                    onPress={() => {
                                        setVisible(true)
                                        setSelectedIndex(index)
                                    }}
                                >
                                    {imageLoad[index] && <AppLoad />}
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
                        images={(orderDetails?.imagesUrl ?? []).map((uri) => ({ uri }))}
                    />
                </ScrollView >
            </Container >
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