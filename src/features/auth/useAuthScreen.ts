import { useState } from "react";

import { auth } from "core/firebase/firebaseConfig";
import { useToast } from "shared/global/zustand/useToast";
import { fetchUserData } from "@features/splash/repositories";
import { useAppNavigation } from "shared/navigation/useAppNavigation";
import { signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useUserStore, UserRoleEnum } from "shared/global/zustand/useUserStore";
import { saveTokenToFirestore } from "core/notifications/notificationsService";

export const useAuthScreen = () => {
    const { setToast } = useToast()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [seePassword, setSeePassword] = useState(false);
    const [buttonIsLoading, setButtonIsLoading] = useState(false);

    const { setUser } = useUserStore()
    const { goToTabNavigator } = useAppNavigation()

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

    const handleLogin = async () => {
        setButtonIsLoading(true)
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const user = userCredential.user
            const userInfo = await fetchUserData(user.uid)

            if(!userInfo) {
                setToast("error", "invalid_user")
                return
            }

            if (!auth.currentUser?.displayName) {
                await updateProfile(user, { displayName: userInfo?.name })
            }

            await saveTokenToFirestore(user.uid)

            setUser({
                name: userInfo?.name,
                email: auth.currentUser?.email ?? "",
                role: setUserRole(userInfo?.role ?? "")
            })

            goToTabNavigator()
        } catch (error) {
            setToast("error", "incorrect_credentials")
        } finally {
            setButtonIsLoading(false)
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        handleLogin,
        seePassword,
        setSeePassword,
        buttonIsLoading,
    }
}