import { useAuth } from "@/hooks/use-auth";
import { UserProfile } from "@/models/user";
import { updateUserProfile } from "@/services/user-service";

export function useProfile() {
  const { user, refreshProfile } = useAuth();

  async function updateProfile(changes: Pick<UserProfile, "pseudo" | "address">) {
    if (!user) {
      throw new Error("Aucun utilisateur connecté.");
    }

    await updateUserProfile(user.uid, changes);
    await refreshProfile();
  }

  return { updateProfile };
}
