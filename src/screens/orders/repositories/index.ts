import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { db, storage, auth } from "../../../services/firebase/firebaseConfig";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { collection, doc, getDocs, query, orderBy, limit, startAfter, writeBatch, where, onSnapshot, updateDoc, QueryDocumentSnapshot } from "firebase/firestore";

import { getDocData } from "services/firebase/helper";
import { CreateServiceOrder, DocumentType, ImageInfoType, OrdersSummaryType, OrderType } from "./types";
import { OrderStatusEnum } from "../types";

const collectionName = "orders"
const collectionSummaryName = "orders_summary"

const createServiceOrder = async ({ servicePrice, notes, file, images, client, awnings, status }: CreateServiceOrder) => {
    const createdAt = new Date()

    const newDocRef = doc(collection(db, collectionName));

    let imageFile: { filesUrl: string[], paths: string[] } = { filesUrl: [], paths: [] }
    let DocumentFile: { uri: string, path: string, name: string | null | undefined } | undefined

    const batch = writeBatch(db);

    try {
        DocumentFile = file && await uploadFileToFirebase(file)
        imageFile = images && await uploadImagesToFirebase(images)

        batch.set(doc(db, collectionSummaryName, newDocRef.id), {
            status,
            createdAt,
            servicePrice,
            clientName: client.name,
            salesman: {
                id: auth.currentUser?.uid,
                name: auth.currentUser?.displayName,
            },
        });

        batch.set(newDocRef, {
            notes,
            client,
            status,
            awnings,
            createdAt,
            servicePrice,
            file: DocumentFile || null,
            imagesUrl: imageFile.filesUrl || null,
            salesman: {
                id: auth.currentUser?.uid,
                name: auth.currentUser?.displayName,
            },
        });

        await batch.commit();
    } catch (error) {
        if (imageFile.paths?.length) {
            await deleteFilesFromFirebase(imageFile.paths)
        }
        if (DocumentFile?.path) {
            await deleteFilesFromFirebase([DocumentFile.path]);
        }
        console.log("ERROR: " + error)
        throw error;
    }
}

const getOrderById = async (clientId: string): Promise<OrderType> => {
    const order = getDocData<OrderType>(collectionName, clientId)
    return order
}

const updateServiceOrder = async (id: string, data: Partial<CreateServiceOrder>) => {
    const batch = writeBatch(db);

    batch.update(doc(db, collectionSummaryName, id), {
        status: data.status,
        ...(data.status === OrderStatusEnum.CONCLUDED && { finishedAt: new Date() }),
    });

    batch.update(doc(db, collectionName, id), data as CreateServiceOrder);

    await batch.commit();
}

const listLimit = 20
let lastVisibleOrder: QueryDocumentSnapshot | null = null;

const loadInitialOrders = async (): Promise<OrdersSummaryType[]> => {
    const q = query(collection(db, collectionSummaryName), orderBy("createdAt", "desc"), limit(listLimit));
    const snapshot = await getDocs(q);

    const orders = snapshot.docs.map((doc) => {
        const data = doc.data() as Omit<OrdersSummaryType, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    lastVisibleOrder = snapshot.docs[snapshot.docs.length - 1];

    return orders;
}

const loadMoreOrders = async (): Promise<OrdersSummaryType[]> => {
    if (!lastVisibleOrder) return [];

    const q = query(
        collection(db, collectionSummaryName),
        orderBy("createdAt", "desc"),
        startAfter(lastVisibleOrder),
        limit(listLimit)
    );

    const snapshot = await getDocs(q);

    lastVisibleOrder =
        snapshot.docs.length > 0
            ? snapshot.docs[snapshot.docs.length - 1]
            : lastVisibleOrder;

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<OrdersSummaryType, "id">),
    }));
};

const searchOrdersByPrefix = async (prefix: string): Promise<OrdersSummaryType[]> => {
    const usersRef = collection(db, collectionSummaryName);
    const q = query(
        usersRef,
        where("clientName", ">=", prefix),
        where("clientName", "<=", prefix + "\uf8ff"),
    );
    const querySnapshot = await getDocs(q);

    const clients = querySnapshot.docs.map((doc) => {
        const data = doc.data() as Omit<OrdersSummaryType, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    return clients
};

const listenOrders = (onUpdate: (orders: OrdersSummaryType[]) => void) => {
    const unSub = onSnapshot(collection(db, collectionSummaryName), (snapshot) => {
        const orders = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as OrdersSummaryType));
        onUpdate(orders)
    });

    return unSub;
}

// const updateOrder = async (orderId: string) => {
//     await updateDoc(doc(db, collectionName, orderId), {
//         email: "newemail@email.com",
//     });
// }

// const deleteOrder = async (orderId: string) => {
//     await deleteDoc(doc(db, collectionName, orderId));
// }

const pickDocument = async (): Promise<DocumentType> => {
    const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
    });

    if (!result.canceled && result.assets?.length) {
        const { name, uri, mimeType } = result.assets[0];
        return {
            uri,
            name,
            mimeType: mimeType ?? "image/jpeg",
        };
    }
    return { uri: "", name: "", mimeType: "" };
};

const pickImage = async (): Promise<ImageInfoType | undefined> => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
        alert("Permission to access gallery is required!");
        return { fileName: "", mimeType: "", uri: "" }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
    });

    if (!result.canceled && result.assets?.length) {
        const { fileName, mimeType, uri } = result.assets[0];
        return {
            uri: uri,
            mimeType: mimeType ?? "image/jpeg",
            fileName: fileName ?? "unnamed.jpg",
        };
    }

    return
};

type FileToUpload = {
    uri: string;
    folder?: string;
    mimeType: string | undefined;
    name: string | undefined | null;
};

const uploadFileToFirebase = async (file: FileToUpload) => {
    try {
        const response = await fetch(file.uri);
        const blob = await response.blob();

        const folder = file.folder || "uploads";
        const filePath = `${folder}/${file.name}`;
        const storageRef = ref(storage, filePath);

        await uploadBytes(storageRef, blob, {
            contentType: file.mimeType,
        });

        let fileUrl = await getDownloadURL(storageRef);

        return fileUrl ? { uri: fileUrl, path: filePath, name: file.name } : undefined
    } catch (error) {
        console.error("Error uploading file:", error);
    }
};

export const uploadImagesToFirebase = async (
    images: { uri: string; fileName: string; mimetype: string }[]
) => {
    const uploads = await Promise.all(
        images.map(async (image) => {
            const response = await fetch(image.uri);
            const blob = await response.blob();

            const path = `uploads/${image.fileName}`;
            const storageRef = ref(storage, path);
            await uploadBytes(storageRef, blob, { contentType: image.mimetype });

            const downloadUrl = await getDownloadURL(storageRef);
            return { url: downloadUrl, path };
        })
    );

    return {
        filesUrl: uploads.map((u) => u.url),
        paths: uploads.map((u) => u.path),
    };
};

const deleteFilesFromFirebase = async (paths: string[]) => {
    try {
        await Promise.all(
            paths.map(async (path) => {
                const fileRef = ref(storage, path);
                await deleteObject(fileRef);
            })
        );
        console.log("All images deleted successfully");
    } catch (error) {
        console.error("Error deleting images:", error);
    }
};

export {
    pickImage,
    pickDocument,
    getOrderById,
    listenOrders,
    loadMoreOrders,
    loadInitialOrders,
    createServiceOrder,
    updateServiceOrder,
    searchOrdersByPrefix,
}