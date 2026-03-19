import React, { useEffect } from "react";
import styled from "styled-components/native";

import { fetchUserData } from "./repositories";
import { StackParamList } from "../../shared/navigation/types";
import { StackScreenProps } from "@react-navigation/stack";
import { onAuthStateChanged, updateProfile } from "firebase/auth";
import { UserRoleEnum, useUserStore } from "shared/global/zustand/useUserStore";
import { auth } from "core/firebase/firebaseConfig";

type SplashProps = StackScreenProps<StackParamList, "Splash">;

export const Splash = ({ navigation }: SplashProps) => {

    const { setUser } = useUserStore()

    const setUserRole = (role: string) => {
        switch (role) {
            case role = "admin":
                return UserRoleEnum.ADMIN
            case role = "salesman":
                return UserRoleEnum.SALESMAN
            default:
                return UserRoleEnum.USER
        }
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (u) => {
            if (u) {
                setTimeout(async () => {
                    const userInfo = await fetchUserData(u.uid)
                    if (!auth.currentUser?.displayName) {
                        await updateProfile(u, {
                            displayName: userInfo?.name,
                        });
                    }
                    setUser({
                        id: u.uid,
                        name: userInfo?.name,
                        email: auth.currentUser?.email ?? "",
                        role: setUserRole(userInfo?.role ?? "")
                    })
                    navigation.reset({
                        index: 0,
                        routes: [{ name: "TabNavigator" }],
                    });
                }, 1000);
            } else navigation.reset({
                index: 0,
                routes: [{ name: "Auth" }],
            });
        });

        return unsubscribe;
    }, []);

    return (
        <Container style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <SplashImage
                resizeMode="contain"
                source={require("../../../assets/logo.png")}
            />
        </Container>
    );
}

const Container = styled.View`
    flex: 1;
    padding: 0 16px;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }) => theme.colors.background};
`;

const SplashImage = styled.Image`
    width: 100%;
`;