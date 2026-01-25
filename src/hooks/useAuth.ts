// src/hooks/useAuth.ts
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import type { User } from "firebase/auth";


export const useAuth = () => {
  
  // ==========================
  // تسجيل مستخدم جديد
  // ==========================
  const register = async (name: string, email: string, password: string): Promise<User> => {
    try {
      // إنشاء المستخدم في Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // تحديث الاسم في Firebase Auth
      await updateProfile(user, { displayName: name });

      // حفظ بيانات المستخدم في Firestore
      await setDoc(doc(db, "users", user.uid), {
        name,
        email,
        createdAt: new Date(),
        role: "user",
      });

      return user;
    } catch (err: any) {
      console.error("Firebase register error:", err.message);
      throw new Error(err.message);
    }
  };

  // ==========================
  // تسجيل الدخول
  // ==========================
  const login = async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ✅ تحقق إذا المستخدم مسجّل في Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await signOut(auth); // منع الدخول إذا غير مسجّل
        throw new Error("هذا المستخدم غير مسجّل في قاعدة البيانات");
      }

      return user;
    } catch (err: any) {
      console.error("Firebase login error:", err.message);
      throw new Error(err.message);
    }
  };

  // ==========================
  // تسجيل الخروج
  // ==========================
  const logout = async () => {
    await signOut(auth);
  };

  return { register, login, logout };
};
