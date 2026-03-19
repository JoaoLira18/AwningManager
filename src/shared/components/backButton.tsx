import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "shared/global/zustand/useTheme";
import styled from "styled-components/native";
import { Icon } from "./icon";

export const GoBack = () => {
  const navigation = useNavigation()

  return <BackButton onPress={() => navigation.goBack()} hitSlop={20}>
    <Icon name="arrow-left" size={24} lib="feather" color={"onSurface"}/>
  </BackButton>
}

const BackButton = styled.TouchableOpacity`
  left: 0px;
  padding: 10px;
  position: absolute;
  align-items: center;
  justify-content: center;
`;