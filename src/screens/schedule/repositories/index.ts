import { auth, db } from "../../../services/firebase/firebaseConfig";
import { collection, doc, getDocs, query, orderBy, limit, writeBatch, where } from "firebase/firestore";
import { UserType } from "global/zustand/useUserStore";

import { getDocData, getListData } from "services/firebase/helper";

const collectionName = "schedules"
const collectionSummaryName = "schedules_summary"

const addSchedule = async ({ }: any) => {
    const createdAt = new Date()
    const newClientRef = doc(collection(db, collectionName));
    const batch = writeBatch(db);

    try {
        batch.set(doc(db, collectionSummaryName, newClientRef.id), {
            createdAt: createdAt,
        });

        batch.set(newClientRef, {
            createdAt,
        });

        await batch.commit();
    } catch (e) {
        console.error("Error adding client: ", e);
    }
}

const getScheduleById = async (clientId: string): Promise<any> => {
    const client = getDocData<any>(collectionName, clientId)
    return client
}

const listLimit = 20
let lastVisibleClient: any = null;

const loadInitialSchedules = async (): Promise<any[]> => {
    const q = query(collection(db, collectionSummaryName), orderBy("createdAt"), limit(listLimit));
    const snapshot = await getDocs(q);

    const clients = snapshot.docs.map((doc) => {
        const data = doc.data() as Omit<any, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    lastVisibleClient = snapshot.docs[snapshot.docs.length - 1];

    return clients;
}

const searchScheduleByPrefix = async (prefix: string): Promise<any[]> => {
    const usersRef = collection(db, collectionSummaryName);
    const q = query(
        usersRef,
        where("name", ">=", prefix),
        where("name", "<=", prefix + "\uf8ff"),
    );
    const querySnapshot = await getDocs(q);

    const clients = querySnapshot.docs.map((doc) => {
        const data = doc.data() as Omit<any, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    return clients
};

const getAllUsers = async (): Promise<Omit<UserType, "email">[]> => {
    const users = getListData<Omit<UserType, "email">>("users") 
    return users
}

export { addSchedule, loadInitialSchedules, searchScheduleByPrefix, getScheduleById, getAllUsers }