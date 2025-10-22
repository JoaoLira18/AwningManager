import { AppThemeType } from "./styled";

const base = {
    fontWeight: {
        regular: "500",
        medium: "600",
        bold: "bold",
    },
    fontSizes: {
        sm: "14px",
        md: "16px",
        lg: "18px",
        xl: "24px",
    },
};

const lightTheme: AppThemeType = {
    ...base,
    colors: {
        // Base
        background: "#FFFFFF", // fundo principal
        surface: "#ebeef0ff", // cartões, modal, containers
        surfaceVariant: "#cfd6daff", // variação para diferenciar blocos
        outline: "#D0D7DE", // bordas, divisores, inputs
        
        // Texto
        onBackground: "#1c1c1c", // texto sobre o fundo principal
        onPrimary: "#FFFFFF", // texto sobre botões primários
        onSurface: "#1C1C1C", // texto em cartões/surfaces
        onSurfaceVariant: "#1C1C1C", // variação para diferenciar blocos

        // Ações principais
        primary: "#1991E6", // botões, links, destaque
        primaryContainer: "#D0E8FA", // background de ícones/botões em variação
        onPrimaryContainer: "#002C52", // texto sobre primaryContainer

        // Ações secundárias
        secondary: "#4e7997", // botões secundários, tags
        secondaryContainer: "#E2DFFF",
        onSecondaryContainer: "#1E1167",

        // Ações terciárias (opcional, para avisos/info)
        tertiary: "#34C759", // sucesso, badges
        tertiaryContainer: "#D8F8E1",
        onTertiaryContainer: "#00391E",

        // Erros
        error: "#D32F2F", // mensagens de erro
        errorContainer: "#FAD7D7",
        onErrorContainer: "#5B1212",

        // Neutros
        white: "#FFFFFF", // cor neutra universal
        black: "#000000", // se precisar
        red: "#D32F2F",
        green: "#2aaf30ff",
        yellow: "#e4c510ff",

        // Extras (opcional)
        warning: "#FFA000", // alertas
        info: "#0288D1", // mensagens informativas
    },
};

const darkTheme: AppThemeType = {
    ...base,
    colors: {
        // Base
        background: "#0E151B", // fundo principal
        surface: "#2A2F33", // cartões, modal, containers
        surfaceVariant: "#5a5a5aff", // variação para diferenciar blocos
        outline: "#3E474F", // bordas, divisores, inputs
        
        // Texto
        onBackground: "#e7eef3", // texto sobre background
        onPrimary: "#FFFFFF", // texto sobre botões primários
        onSurface: "#E3E6EA", // texto em cartões/surfaces
        onSurfaceVariant: "#e9e9e9ff", // variação para diferenciar blocos

        // Ações principais
        primary: "#1991e6", // botões, links, destaque
        primaryContainer: "#0D47A1", // background de ícones/botões em variação
        onPrimaryContainer: "#D0E8FA", // texto sobre primaryContainer

        // Ações secundárias
        secondary: "#868686ff", // botões secundários, tags
        secondaryContainer: "#311B92",
        onSecondaryContainer: "#E2DFFF",

        // Ações terciárias (opcional, para avisos/info)
        tertiary: "#81C784", // sucesso, badges
        tertiaryContainer: "#1B5E20",
        onTertiaryContainer: "#D8F8E1",

        // Erros
        error: "#EF9A9A", // mensagens de erro
        errorContainer: "#5B1212",
        onErrorContainer: "#FAD7D7",

        // Neutros
        white: "#FFFFFF",
        black: "#000000",
        red: "#D32F2F",
        green: "#2aaf30ff",
        yellow: "#e4c510ff",

        // Extras (opcional)
        warning: "#FFB74D", // alertas
        info: "#4FC3F7", // mensagens informativas
    },

};

export { lightTheme, darkTheme }