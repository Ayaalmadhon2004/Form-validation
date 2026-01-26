import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import type { User } from "firebase/auth";

export const useAuth = () => {
  // ==========================
  // تسجيل مستخدم جديد (مُحسن للسرعة)
  // ==========================
  const register = async (name: string, email: string, password: string) => {
  // الخطوة الوحيدة التي ننتظرها هي إنشاء الحساب
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // هؤلاء نرسلهم للسيرفر و"ننسى" أمرهم (Fire and Forget)
  // لا نستخدم await هنا لكي لا نعطل المستخدم
  updateProfile(user, { displayName: name });
  setDoc(doc(db, "users", user.uid), {
    name,
    email,
    createdAt: new Date(),
  });

  return user;
};

  // ==========================
  // تسجيل الدخول
  // ==========================
  const login = async (email: string, password: string): Promise<User> => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;

  } catch (err: any) {
    let errorMessage = "Invalid email or password.";
    if (err.code === "auth/user-not-found" || err.code === "auth/invalid-credential") {
      errorMessage = "Invalid email or password.";
    }
    
    throw new Error(errorMessage);
  }
};

  // ==========================
  // تسجيل الخروج
  // ==========================
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err: any) {
      console.error("Logout error:", err.message);
    }
  };

  return { register, login, logout };
};