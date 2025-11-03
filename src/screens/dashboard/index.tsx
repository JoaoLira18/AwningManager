import React, { useEffect } from "react";
import styled from "styled-components/native";
import { StackScreenProps } from "@react-navigation/stack";

import { Icon } from "@components/icon";
import { AppText } from "@components/appText";
import { getAllOrders } from "./repositories";
import { Dimensions, View } from "react-native";
import { StackParamList } from "navigation/types";
import { SafeAreaView } from "react-native-safe-area-context";
import { LineChart, BarChart, PieChart } from "react-native-chart-kit";


type DashboardProps = StackScreenProps<StackParamList, "Dashboard">;

export const Dashboard = ({ navigation }: DashboardProps) => {
  const screenWidth = Dimensions.get("window").width;
  const array = [
    { date: 'May 2025', value: 2 },
    { date: 'Jun 2025', value: 5 },
    { date: 'Jul 2025', value: 8 },
    { date: 'Aug 2025', value: 12 },
    { date: 'Sep 2025', value: 6 },
    { date: 'Oct 2025', value: 4 }
  ]

  const data = {
    labels: array.map((item) => item.date),// ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        data: array.map((item) => item.value),// [50, 80, 40, 95, 70, 60],
        color: () => `rgba(34, 128, 176, 1)`, // optional line color
        strokeWidth: 2, // optional
      },
    ],
    legend: ["Sales over time"],
  };

  const formatDateFromSeconds = (seconds: number): string => {
    const date = new Date(seconds * 1000); // convert seconds → milliseconds
    const month = date.toLocaleString("default", { month: "short" }); // "May"
    const year = date.getFullYear(); // 2025
    return `${month} ${year}`;
  };

  // useEffect(() => {
  //   const getOrders = async () => {
  //     await getAllOrders().then((item) => {
  //       console.log(item.map((item) => ))
        
  //     })
  //   }

  //   getOrders()
  // }, [])

  return (
    <Container>
      <Header>
        <Touchable onPress={() => navigation.navigate("Configuration")}>
          <Icon name="settings" lib="ionicons" size={25} />
        </Touchable>
      </Header>
      <TitleContainer>

        <View style={{ flex: 1, padding: 20, backgroundColor: "#f9fafb" }}>
          <AppText tKey={"dashboard"} />

          <LineChart
            data={data}
            height={220}
            fromZero={true}
            width={screenWidth - 40}
            chartConfig={{
              backgroundGradientFrom: "#fff",
              backgroundGradientTo: "#fff",
              color: (opacity = 1) => `rgba(34, 128, 176, ${opacity})`,
              labelColor: () => "#4b5563",
              propsForDots: {
                r: "5",
                strokeWidth: "2",
                stroke: "#fff",
              },
            }}
            bezier
            style={{ borderRadius: 12 }}
          />

          <AppText tKey="orders_by_type" />

          <PieChart
            data={[
              { name: "Retractable", population: 35, color: "#1D4ED8" },
              { name: "Polycarbonate", population: 25, color: "#3B82F6" },
              { name: "Canvas", population: 15, color: "#93C5FD" },
              { name: "Curtain", population: 10, color: "#60A5FA" },
            ]}
            width={screenWidth - 40}
            height={200}
            accessor={"population"}
            backgroundColor={"transparent"}
            paddingLeft={"15"}
            chartConfig={{
              color: () => "#fff",
            }}
            absolute
          />
        </View>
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