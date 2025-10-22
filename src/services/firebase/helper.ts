import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "./firebaseConfig";

export const getDocData = async <T>(collectionName: string, id: string): Promise<T> => {
  const ref = doc(db, collectionName, id)
  const snap = await getDoc(ref)
  if (!snap.exists()) throw new Error(`${collectionName} document not found`);
  return { id: snap.id, ...(snap.data() as Omit<T, "id">) } as T;
};

export const getListData = async <T>(collectionName: string): Promise<T[]> => {
  const ref = collection(db, collectionName);
  const snap = await getDocs(ref);

  const list = snap.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<T, "id">),
  })) as T[];

  return list;
};