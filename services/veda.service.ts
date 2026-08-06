import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface Veda {
  id: string;
  code: string;
  order: number;
  active: boolean;
  names: {
    en: string;
    ta: string;
    sa: string;
  };
}

export async function getVedas(): Promise<Veda[]> {
  const snapshot = await getDocs(collection(db, "vedas"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Veda, "id">),
  }));
}