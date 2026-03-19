import styled from "styled-components/native";
import React, { useEffect, useState } from "react";
import { Dimensions, ScrollView } from "react-native";
import { StackScreenProps } from "@react-navigation/stack";

import { AppText } from "@components/appText";
import { AppLoad } from "@components/appLoad";
import { StackParamList } from "shared/navigation/types";
import { getOrdersWithTime } from "./repositories";
import { useTheme } from "shared/global/zustand/useTheme";
import { LineChart, BarChart } from "react-native-chart-kit";
import { SafeAreaView } from "react-native-safe-area-context";
import { SalesCommissionBox } from "@components/salesCommissionBox";
import { formatSellerData } from "shared/services/format/salesmanDataFormat";
import { OrdersSummaryType } from "@features/orders/repositories/types";
import { View } from "react-native";

type DashboardProps = StackScreenProps<StackParamList, "Dashboard">;

type GraphicDataType = {
  date: string;
  month: number;
  value: number;
}

export const Dashboard = ({ navigation }: DashboardProps) => {
  const { theme } = useTheme()

  const [isLoading, setIsLoading] = useState(true)
  const [graphicData, setGraphicData] = useState<GraphicDataType[]>([])
  const [sellerData, setSellerData] = useState<{ name: string, total: number }[]>([])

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

  const requestOrdersFromLastMonth = async () => {
    await getOrdersWithTime(1)
      .then((orders) => {
        // console.log(orders.map((item) => new Date(item.finishedAt.seconds * 1000)))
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
    // console.log(sellerData)
    requestOrdersFromSixMonths()
    requestOrdersFromLastMonth()
  }, [])

  return (
    <Container>
      <ScrollView style={{flex: 1}}>
        <TitleContainer>
          {
            isLoading
              ? <AppLoad />
              : <ContainerContent>
                {
                  sellerData.length <= 0 && graphicData.length <= 0 &&
                  <View style={{ marginTop: 20}}>
                    <AppText size="sm" color={"secondary"} tKey={"no_graphics_to_show"} />
                  </View>
                }
                {
                  sellerData.map((salesman, index) =>
                    <SalesCommissionBox
                      key={index}
                      commissionPercent={salesman.name === "Otoniel Oliveira" ? 5 : 10}
                      totalSales={salesman.total}
                      salesmanName={salesman.name}
                    />
                  )
                }
                {
                  sellerData.length > 0 &&
                  <>
                    <LegendContainer>
                      <AppText size="sm" color={"secondary"} tKey={"sales_by_salesman"} />
                    </LegendContainer>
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
                  </>
                }
                {
                  graphicData.length > 0 &&
                  <>
                    <LegendContainer>
                      <AppText size="sm" color={"secondary"} tKey={"sales_over_time"} />
                    </LegendContainer>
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
                        propsForLabels: {
                          fontSize: 12,
                        },
                        propsForDots: {
                          r: "5",
                          strokeWidth: "2",
                          stroke: theme.colors.white,
                        },
                      }}
                      bezier
                      style={{ borderRadius: 12 }}
                    />
                  </>
                }
              </ContainerContent>
          }
        </TitleContainer>
      </ScrollView>
    </Container>
  );
}

const Container = styled(SafeAreaView)`
    flex: 1;
    align-items: center;
    justify-content: flex-start;
    background-color: ${({ theme }) => theme.colors.background};
`;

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

const LegendContainer = styled.View`
  align-items: center;
  padding: 10px;
  /* margin-bottom: 10px; */
`;
