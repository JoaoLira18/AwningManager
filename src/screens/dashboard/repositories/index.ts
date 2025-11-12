import { OrdersSummaryType } from "@screens/orders/repositories/types";
import { collection, getDocs, limit, orderBy, query, Timestamp, where } from "firebase/firestore";
import { db } from "services/firebase/firebaseConfig";

export const getOrdersWithTime = async (time: number): Promise<OrdersSummaryType[]> => {
    const monthsAgo = new Date();
    monthsAgo.setMonth(monthsAgo.getMonth() - time);

    const q = query(
        collection(db, "orders_summary"),
        where("finishedAt", ">=", Timestamp.fromDate(monthsAgo)),
        orderBy("finishedAt", "desc"),
    );
    const snapshot = await getDocs(q);

    const orders = snapshot.docs.map((doc) => {
        const data = doc.data() as Omit<OrdersSummaryType, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    return orders;
}

