import { doc, getDoc } from "firebase/firestore";
import { UserType } from "shared/global/zustand/useUserStore";
import { db } from "core/firebase/firebaseConfig";

const fetchUserData = async (uid: string): Promise<UserType | null> => {
    try {
        const userDoc = await getDoc(doc(db, "users", uid));

        if (userDoc.exists()) {
            const data = userDoc.data() as UserType;
            return data;
        } else {
            return null;
        }
    } catch (error) {
        console.log("ERROR: " + error)
        return null;
    }
};

export { fetchUserData }