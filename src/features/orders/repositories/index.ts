import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { collection, doc, getDocs, query, orderBy, limit, startAfter, writeBatch, where, onSnapshot, QueryDocumentSnapshot, QueryConstraint } from "firebase/firestore";

import { OrderStatusEnum, OrderStatusFilterEnum } from "../types";
import { CreateServiceOrder, DocumentType, ImageInfoType, OrdersSummaryType, OrderType, SalesmanOrderType, UserType } from "./types";
import { db, auth, storage } from "core/firebase/firebaseConfig";
import { getDocData } from "core/firebase/helper";

const collectionName = "orders"
const collectionSummaryName = "orders_summary"

const createServiceOrder = async ({ servicePrice, notes, file, images, client, awnings, status, salesman }: CreateServiceOrder) => {
    const createdAt = new Date()

    console.log(salesman)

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
                id: salesman ? salesman.id : auth.currentUser?.uid,
                name: salesman ? salesman.name : auth.currentUser?.displayName,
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
            imagesUrl: {
                urls: imageFile.filesUrl || null,
                paths: imageFile.paths || null
            },
            salesman: {
                id: salesman ? salesman.id : auth.currentUser?.uid,
                name: salesman ? salesman.name : auth.currentUser?.displayName,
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

const getOrderById = async (orderId: string): Promise<OrderType> => {
    const order = getDocData<OrderType>(collectionName, orderId)
    return order
}

const getUsers = async (): Promise<UserType[]> => {
    const querySnapshot = await getDocs(collection(db, "users"));

    const users = querySnapshot.docs.map((doc) => {
        const data = doc.data() as Omit<UserType, "id">;
        return {
            id: doc.id,
            ...data,
        };
    });

    return users;
};

const updateServiceOrder = async (
    id: string,
    data: Partial<CreateServiceOrder>
) => {
    const batch = writeBatch(db);

    const summaryRef = doc(db, collectionSummaryName, id);
    const fullRef = doc(db, collectionName, id);

    const updateData: Partial<CreateServiceOrder> = { ...data };

    if (data.status === OrderStatusEnum.CONCLUDED) {
        updateData.finishedAt = new Date();
    }

    batch.update(summaryRef, updateData);

    batch.update(fullRef, updateData);

    await batch.commit();
};

const updateFullServiceOrder = async (
    id: string,
    data: Partial<CreateServiceOrder>
) => {
    const batch = writeBatch(db);

    const summaryRef = doc(db, collectionSummaryName, id);
    const fullRef = doc(db, collectionName, id);

    // Update full order doc with all fields
    batch.update(fullRef, { ...data });

    // Build summary update with only summary-relevant fields
    const summaryUpdate: Record<string, any> = {};

    if (data.status) summaryUpdate.status = data.status;
    if (data.servicePrice) summaryUpdate.servicePrice = data.servicePrice;
    if (data.client) summaryUpdate.clientName = data.client.name;
    if (data.salesman) summaryUpdate.salesman = data.salesman;

    if (Object.keys(summaryUpdate).length > 0) {
        batch.update(summaryRef, summaryUpdate);
    }

    await batch.commit();
};

const listLimit = 20
let lastVisibleOrder: QueryDocumentSnapshot | null = null;

const loadInitialOrders = async (status?: OrderStatusFilterEnum | undefined): Promise<OrdersSummaryType[]> => {
    const constraints: QueryConstraint[] = []

    if (status && status !== OrderStatusFilterEnum.ALL) {
        constraints.push(where("status", "==", status))
    }

    constraints.push(orderBy("createdAt", "desc"))
    constraints.push(limit(listLimit))

    const q = query(collection(db, collectionSummaryName), ...constraints);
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

const loadMoreOrders = async (status?: OrderStatusFilterEnum | undefined): Promise<OrdersSummaryType[]> => {

    if (!lastVisibleOrder) return [];

    const constraints: QueryConstraint[] = []

    if (status && status !== OrderStatusFilterEnum.ALL) {
        constraints.push(where("status", "==", status))
    }

    constraints.push(orderBy("createdAt", "desc"))
    constraints.push(startAfter(lastVisibleOrder))
    constraints.push(limit(listLimit))

    const q = query(collection(db, collectionSummaryName), ...constraints);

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

const searchOrdersByPrefix = async (prefix: string, status?: OrderStatusFilterEnum | undefined): Promise<OrdersSummaryType[]> => {

    const constraints: QueryConstraint[] = []
    const usersRef = collection(db, collectionSummaryName);

    if (status && status !== OrderStatusFilterEnum.ALL) {
        constraints.push(where("status", "==", status))
    }

    constraints.push(where("clientName", ">=", prefix))
    constraints.push(where("clientName", "<=", prefix + "\uf8ff"))
    constraints.push(limit(listLimit))

    const q = query(usersRef, ...constraints);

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
    getUsers,
    pickImage,
    pickDocument,
    getOrderById,
    listenOrders,
    loadMoreOrders,
    loadInitialOrders,
    createServiceOrder,
    updateServiceOrder,
    searchOrdersByPrefix,
    deleteFilesFromFirebase,
    updateFullServiceOrder,
}