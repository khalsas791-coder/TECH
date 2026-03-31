import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { toast } from 'react-hot-toast';

export const useAdminData = (docId, defaultData, isAdmin) => {
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'content', docId));
        if (docSnap.exists()) {
          setData({ ...defaultData, ...docSnap.data() });
        }
      } catch (e) {
        console.warn("Using default static content");
      }
    };
    fetchData();
  }, [docId]);

  const updateData = async (field, value) => {
    if (!isAdmin) return;
    try {
      const docRef = doc(db, 'content', docId);
      await setDoc(docRef, { [field]: value }, { merge: true });
      setData(prev => ({ ...prev, [field]: value }));
      toast.success("Cloud synced!");
    } catch (e) {
      toast.error("Sync Failed");
    }
  };

  return [data, updateData];
};
