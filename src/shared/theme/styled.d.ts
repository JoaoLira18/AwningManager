import "styled-components";
import "styled-components/native";

export interface AppThemeType {
  colors: {
    background: string
    onBackground: string
    surface: string
    surfaceVariant: string
    outline: string

    onPrimary: string
    onSurface: string
    onSurfaceVariant: string

    primary: string
    primaryContainer: string
    onPrimaryContainer: string

    secondary: string
    secondaryContainer: string
    onSecondaryContainer: string

    tertiary: string
    tertiaryContainer: string
    onTertiaryContainer: string

    error: string
    errorContainer: string
    onErrorContainer: string

    white: string
    black: string
    red: string
    green: string
    yellow: string,

    warning: string
    info: string
  }

  fontWeight: {
    regular: string;
    medium: string;
    bold: string;
  };
  fontSizes: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

declare module "styled-components" {
  export interface DefaultTheme extends AppThemeType { }
}

declare module "styled-components/native" {
  export interface DefaultTheme extends AppThemeType { }
}