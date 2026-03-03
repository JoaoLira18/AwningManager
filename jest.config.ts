import type { Config } from 'jest';

const config: Config = {
    preset: "jest-expo",
    testEnvironment: "node",
    setupFilesAfterEnv: ["./jest.setup.ts"],
    moduleDirectories: ["node_modules", "src"],
    transformIgnorePatterns: [
        "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)"
    ]
};

export default config;