import { create } from "zustand";

export type UserType = {
    id: string;
    name: string;
    email: string;
    role: UserRoleEnum;
};

type UserState = {
    user: UserType;
    clearUser: () => void;
    setUser: (user: any) => void;
};

export enum UserRoleEnum {
    USER = "user",
    ADMIN = "admin",
    SALESMAN = "salesman",
}

const initialUser = {
    id: "",
    name: "",
    email: "",
    role: UserRoleEnum.USER,
}

export const useUserStore = create<UserState>()(
    (set) => ({
        user: initialUser,
        setUser: (user: UserType) => set({ user }),
        clearUser: () => set({ user: initialUser }),
    })
);
