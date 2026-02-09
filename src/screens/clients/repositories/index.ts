import { auth, db } from "../../../services/firebase/firebaseConfig";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, getDocs, query, orderBy, limit, startAfter, writeBatch, getDoc, where, QueryDocumentSnapshot } from "firebase/firestore";

import { ClientType, AddClientProp, ClientSummaryType } from "./types";
import { getDocData } from "services/firebase/helper";

const collectionName = "clients"
const collectionSummaryName = "clients_summary"

const addClient = async ({ name, email, phone, address, observations }: AddClientProp) => {
    const createdAt = new Date()
    const newClientRef = doc(collection(db, collectionName));
    const batch = writeBatch(db);

    try {
        batch.set(doc(db, collectionSummaryName, newClientRef.id), {
            name,
            phone,
            createdAt: createdAt,
        });

        batch.set(newClientRef, {
            name,
            email,
            phone,
            address,
            createdAt,
            observations,
        });

        await batch.commit();
    } catch (e) {
        console.error("Error adding client: ", e);
    }
}

const updateClient = async (clientId: string, data: Partial<AddClientProp>) => {
    const batch = writeBatch(db);

    batch.update(doc(db, collectionSummaryName, clientId), {
        ...data,
        updatedAt: new Date(),
    });

    batch.update(doc(db, collectionName, clientId), data);

    await batch.commit();
}

const getClientById = async (clientId: string): Promise<ClientType> => {
    const client = getDocData<ClientType>(collectionName, clientId)
    return client
}

const listLimit = 20
let lastVisibleClient: QueryDocumentSnapshot | null = null;

const loadInitialClients = async (): Promise<ClientSummaryType[]> => {
    const q = query(collection(db, collectionSummaryName), orderBy("createdAt", "desc"), limit(listLimit));
    const snapshot = await getDocs(q);

    lastVisibleClient =
        snapshot.docs.length > 0
            ? snapshot.docs[snapshot.docs.length - 1]
            : null;

    const clients = snapshot.docs.map((doc) => {
        const data = doc.data() as Omit<ClientSummaryType, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    return clients;
}

export const loadMoreClients = async (): Promise<ClientSummaryType[]> => {
    if (!lastVisibleClient) return [];

    const q = query(
        collection(db, collectionSummaryName),
        orderBy("createdAt", "desc"),
        startAfter(lastVisibleClient),
        limit(listLimit)
    );

    const snapshot = await getDocs(q);

    lastVisibleClient =
        snapshot.docs.length > 0
            ? snapshot.docs[snapshot.docs.length - 1]
            : lastVisibleClient;

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<ClientSummaryType, "id">),
    }));
};

const searchClientsByPrefix = async (prefix: string): Promise<ClientSummaryType[]> => {
    const usersRef = collection(db, collectionSummaryName);
    const q = query(
        usersRef,
        where("name", ">=", prefix),
        where("name", "<=", prefix + "\uf8ff"),
    );
    const querySnapshot = await getDocs(q);

    const clients = querySnapshot.docs.map((doc) => {
        const data = doc.data() as Omit<ClientSummaryType, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    return clients
};

const listenClients = (onUpdate: (clients: ClientSummaryType[]) => void) => {
    const unSub = onSnapshot(collection(db, collectionSummaryName), (snapshot) => {
        const clients = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as ClientSummaryType));
        onUpdate(clients)
    });

    return unSub;
}

// const loadNextClients = async () => {
//     const q = query(
//         collection(db, collectionName),
//         orderBy("createdAt"),
//         startAfter(lastVisibleClient),
//         limit(listLimit)
//     );

//     const snapshot = await getDocs(q);

//     lastVisibleClient = snapshot.docs[snapshot.docs.length - 1];

//     return snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//     }));
// }

// const updateClient = async (clientId: string) => {
//     await updateDoc(doc(db, collectionName, clientId), {
//         email: "newemail@email.com",
//     });
// }

// const deleteClient = async (clientId: string) => {
//     await deleteDoc(doc(db, collectionName, clientId));
// }

export { addClient, loadInitialClients, searchClientsByPrefix, getClientById, updateClient, listenClients }