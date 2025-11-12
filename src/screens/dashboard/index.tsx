import React, { useEffect, useState } from "react";
import styled from "styled-components/native";
import { StackScreenProps } from "@react-navigation/stack";

import { Icon } from "@components/icon";
import { AppText } from "@components/appText";
import { AppLoad } from "@components/appLoad";
import { Dimensions, View } from "react-native";
import { StackParamList } from "navigation/types";
import { getOrdersWithTime } from "./repositories";
import { useTheme } from "global/zustand/useTheme";
import { LineChart, BarChart } from "react-native-chart-kit";
import { SafeAreaView } from "react-native-safe-area-context";
import { OrdersSummaryType } from "@screens/orders/repositories/types";

type DashboardProps = StackScreenProps<StackParamList, "Dashboard">;

type GraphicDataType = {
  date: string;
  month: number;
  value: number;
}

export const Dashboard = ({ navigation }: DashboardProps) => {
  const { theme } = useTheme()

  const [sellerData, setSellerData] = useState<{ name: string, total: number }[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [graphicData, setGraphicData] = useState<GraphicDataType[]>([])

  const screenWidth = Dimensions.get("window").width;

  const salesmanData = {
    labels: sellerData.map((item) => item.name),
    datasets: [
      {
        data: sellerData.map((item) => item.total),
      },
    ],
  };

  const data = {
    labels: graphicData.map((item) => item.date),
    datasets: [
      {
        data: graphicData.map((item) => item.value),
        color: () => theme.colors.secondary,
        strokeWidth: 2,
      },
    ],
    legend: ["sales_over_time"],
  };

  const formatDateFromSeconds = (seconds: number): string => {
    const date = new Date(seconds * 1000);
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();
    return `${month} ${year}`;
  };

  const formatGraphicData = (graphicData: OrdersSummaryType[]) => {
    var totalByMonth: GraphicDataType[] = []

    graphicData.forEach((order) => {
      const month = new Date(order.finishedAt.seconds * 1000).getMonth() + 1
      const graphicTime = formatDateFromSeconds(order.finishedAt.seconds)
      const value = Number(order.servicePrice);

      const existingMonth = totalByMonth.find((item) => item.month === month);

      if (existingMonth) {
        existingMonth.value += value;
      } else {
        totalByMonth.push({ month, value, date: graphicTime });
      }
    })

    return totalByMonth
  }

  const formatSellerData = (orders: OrdersSummaryType[]) => {

    const grouped = orders.reduce<Record<string, OrdersSummaryType[]>>((acc, order) => {
      if (!acc[order.salesman.id]) {
        acc[order.salesman.id] = [];
      }
      acc[order.salesman.id].push(order);
      return acc;
    }, {});

    const sellerData = Object.values(grouped).map((ordersOfSeller) => {
      const name = ordersOfSeller[0].salesman.name;
      const total = ordersOfSeller.reduce(
        (sum, order) => sum + Number(order.servicePrice),
        0
      );

      return { name, total };
    });

    console.log(sellerData);
    return sellerData;
  };

  const requestOrdersFromLastMonth = async () => {
    await getOrdersWithTime(1)
      .then((orders) => {
        console.log(orders.map((order) => new Date(order.finishedAt.seconds * 1000)))
        const sellerData = formatSellerData(orders)
        setSellerData(sellerData)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  const requestOrdersFromSixMonths = async () => {
    await getOrdersWithTime(6)
      .then((orders) => {
        const data = formatGraphicData(orders)
        setGraphicData(data.reverse())
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    requestOrdersFromSixMonths()
    requestOrdersFromLastMonth()
  }, [])

  return (
    <Container>
      <Header>
        <Touchable onPress={() => navigation.navigate("Configuration")}>
          <Icon name="settings" lib="ionicons" size={25} />
        </Touchable>
      </Header>
      <TitleContainer>

        {
          isLoading
            ? <AppLoad />
            : <ContainerContent>
              <BarChart
                data={salesmanData}
                width={screenWidth - 20}
                height={220}
                fromZero={true}
                yAxisLabel=""
                yAxisSuffix=""
                showValuesOnTopOfBars={true}
                chartConfig={{
                  backgroundGradientFrom: theme.colors.background,
                  backgroundGradientTo: theme.colors.background,
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(34, 128, 176, ${opacity})`,
                  labelColor: () => theme.colors.secondary,
                  propsForLabels: {
                    fontSize: 12,
                  },
                }}
                style={{
                  borderRadius: 12,
                  marginVertical: 8,
                }}
              />
              <LineChart
                data={data}
                height={220}
                fromZero={true}
                width={screenWidth - 20}
                yLabelsOffset={2}
                chartConfig={{
                  backgroundGradientFrom: theme.colors.background,
                  backgroundGradientTo: theme.colors.background,
                  color: (opacity = 1) => `rgba(34, 128, 176, ${opacity})`,
                  labelColor: () => theme.colors.secondary,
                  propsForDots: {
                    r: "5",
                    strokeWidth: "2",
                    stroke: theme.colors.white,
                  },
                }}
                bezier
                style={{ borderRadius: 12 }}
              />
            </ContainerContent>
        }
      </TitleContainer>
    </Container>
  );
}

const Container = styled(SafeAreaView)`
    flex: 1;
    align-items: center;
    justify-content: flex-start;
    background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  width: 100%;
  padding: 16px;
  flex-direction: row;
  align-items: center;
  padding-bottom: 8px;
  justify-content: flex-end;
`;

const Touchable = styled.TouchableOpacity``;

const TitleContainer = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const ContainerContent = styled.View`
  flex: 1;
  padding: 10px;
  background-color: ${({ theme }) => theme.colors.background};
`;
