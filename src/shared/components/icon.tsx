import {
    Entypo,
    Zocial,
    Feather,
    Ionicons,
    Fontisto,
    Octicons,
    AntDesign,
    EvilIcons,
    Foundation,
    FontAwesome,
    FontAwesome5,
    FontAwesome6,
    MaterialIcons,
    SimpleLineIcons,
    MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useTheme } from "shared/global/zustand/useTheme";
import { TextStyle } from "react-native";

export type IconLibrary =
    "zocial" |
    "entypo" |
    "feather" |
    "fontisto" |
    "ionicons" |
    "evilicons" |
    "octicons" |
    "antdesign" |
    "foundation" |
    "fontawesome" |
    "fontawesome5" |
    "fontawesome6" |
    "materialicons" |
    "simplelineicons" |
    "materialcommunityicons"

interface IconProps {
    name: string
    size?: number
    color?: string
    style?: TextStyle
    lib?: IconLibrary
}

export const Icon = ({ name, size = 20, color = "primary", style, lib = 'fontawesome' }: IconProps) => {
    const { theme } = useTheme()
    const finalColor = theme.colors[color as keyof typeof theme.colors];

    switch (lib.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()) {
        case "zocial":
            return <Zocial name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "entypo":
            return <Entypo name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "feather":
            return <Feather name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "fontisto":
            return <Fontisto name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "ionicons":
            return <Ionicons name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "evilicons":
            return <EvilIcons name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "octicons":
            return <Octicons name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "antdesign":
            return <AntDesign name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "foundation":
            return <Foundation name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "materialicons":
            return <MaterialIcons name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "fontawesome":
            return <FontAwesome name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "fontawesome5":
            return <FontAwesome5 name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "fontawesome6":
            return <FontAwesome6 name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "simplelineicons":
            return <SimpleLineIcons name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        case "materialcommunityicons":
            return <MaterialCommunityIcons name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
        default:
            return <FontAwesome name={name as any} color={finalColor} style={{ fontSize: size, ...style }} />
    }
}