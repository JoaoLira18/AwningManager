import { OrdersSummaryType } from "@screens/orders/repositories/types";
import { collection, getDocs, limit, orderBy, query, Timestamp, where } from "firebase/firestore";
import { db } from "services/firebase/firebaseConfig";

export const getAllOrders = async (): Promise<OrdersSummaryType[]> => {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const q = query(
        collection(db, "orders_summary"),
        where("finishedAt", ">=", Timestamp.fromDate(sixMonthsAgo)),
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

// // Example: range query
// const startDate = new Date("2025-10-01"); // inclusive
// const endDate = new Date("2025-10-18");   // exclusive (or inclusive depending on your logic)

// const q = query(
//   collection(db, "items"),
//   where("createdAt", ">=", Timestamp.fromDate(startDate)),
//   where("createdAt", "<=", Timestamp.fromDate(endDate))
// );

// const querySnapshot = await getDocs(q);

// const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

// console.log(items);
