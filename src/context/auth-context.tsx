import { createContext, PropsWithChildren, useEffect, useState } from "react";
import { User as FirebaseUser } from "firebase/auth";

import { UserProfile } from "@/models/user";
import {
  deleteAccount,
  loginUser,
  logoutUser,
  registerUser,
  subscribeToAuthChanges,
  translateAuthError,
} from "@/services/auth-service";
import { getUserProfile } from "@/services/user-service";

type AuthContextValue = {
  user: UserProfile | null;
  loading: boolean;
  firebaseUser: FirebaseUser | null;

  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    pseudo: string,
    address: string,
  ) => Promise<void>;
  signOut: () => Promise<void>;
  removeAccount: (password: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export function AuthProvider({ children }: PropsWithChildren) {
  const [firebaseUser, setFirebaseUser] =
    useState<FirebaseUser | null>(null);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(authUser: FirebaseUser) {
    const profile = await getUserProfile(authUser.uid);

    if (profile) {
      setUser(profile);
      return;
    }

    // Cas de secours : le compte Firebase existe mais le profil Firestore
    // n'est pas encore présent.
    setUser({
      uid: authUser.uid,
      email: authUser.email ?? "",
      pseudo: authUser.displayName ?? "",
      address: "",
    });
  }

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (authUser) => {
      setFirebaseUser(authUser);

      if (!authUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        await loadProfile(authUser);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  async function signIn(email: string, password: string) {
    try {
      await loginUser(email, password);
    } catch (error) {
      throw new Error(translateAuthError(error));
    }
  }

  async function signUp(
    email: string,
    password: string,
    pseudo: string,
    address: string,
  ) {
    try {
      const profile = await registerUser(
        email,
        password,
        pseudo,
        address,
      );

      setUser(profile);
    } catch (error) {
      throw new Error(translateAuthError(error));
    }
  }

  async function signOut() {
    await logoutUser();
  }

  async function removeAccount(password: string) {
    if (!firebaseUser) {
      throw new Error("Aucun utilisateur connecté.");
    }

    try {
      await deleteAccount(firebaseUser, password);
    } catch (error) {
      throw new Error(translateAuthError(error));
    }
  }

  async function refreshProfile() {
    if (!firebaseUser) return;

    const profile = await getUserProfile(firebaseUser.uid);
    setUser(profile ?? null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        firebaseUser,
        signIn,
        signUp,
        signOut,
        removeAccount,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}