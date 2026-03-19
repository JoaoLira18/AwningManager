import { useEffect, useState } from "react";

import { getAuth, signOut } from "firebase/auth";
import { useTheme } from "shared/global/zustand/useTheme";
import { getOrdersWithTime } from "@features/dashboard/repositories";
import { useAppNavigation } from "shared/navigation/useAppNavigation";
import { formatSellerData } from "shared/services/format/salesmanDataFormat";
import { useUserStore, UserRoleEnum } from "shared/global/zustand/useUserStore";

export const useConfigsScreen = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [sellerData, setSellerData] = useState<{ id: String, name: string, total: number }[]>([])

    const { goToAuth } = useAppNavigation()
    const { setIsDark, isDark } = useTheme()
    const { user, clearUser } = useUserStore()

    const seller = sellerData[0] ?? null;
    const isSalesman = user.role === UserRoleEnum.SALESMAN;

    useEffect(() => {
        if (isSalesman) {
            requestOrdersFromLastMonth();
        } else {
            setSellerData([]);
            setIsLoading(false);
        }
    }, [user.role]);

    const logoutUser = async () => {
        const auth = getAuth();

        await signOut(auth).then(() => {
            clearUser()
            goToAuth()
        })
    }

    const requestOrdersFromLastMonth = async () => {
        try {
            setIsLoading(true);
            const orders = await getOrdersWithTime(1);
            const formatted = formatSellerData(orders);
            setSellerData(formatted);
        } catch (error) {
            console.error("Failed to load seller orders", error);
            setSellerData([]);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        user,
        isSalesman,
        isDark,
        setIsDark,
        seller,
        sellerData,
        isLoading,
        logoutUser,
    }
}