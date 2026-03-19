import { OrdersSummaryType } from "@features/orders/repositories/types";

export const formatSellerData = (orders: OrdersSummaryType[]): { id: string, name: string; total: number }[] => {

    const grouped = orders.reduce<Record<string, OrdersSummaryType[]>>((acc, order) => {
        if (!acc[order.salesman.id]) {
            acc[order.salesman.id] = [];
        }
        acc[order.salesman.id].push(order);
        return acc;
    }, {});

    // if (userId) {
    //     console.log()
    //     return grouped[userId] ? [{name: grouped[userId].}]
    // }

    const sellerData = Object.values(grouped).map((ordersOfSeller) => {
        const name = ordersOfSeller[0].salesman.name;
        const total = ordersOfSeller.reduce(
            (sum, order) => sum + Number(order.servicePrice),
            0
        );
        const salesmanId = ordersOfSeller[0].salesman.id;

        return { id: salesmanId, name, total };
    });

    return sellerData;
};