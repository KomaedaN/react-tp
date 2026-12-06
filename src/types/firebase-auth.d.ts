// Les types publics de Firebase peuvent ne pas exposer cette fonction.
// Le projet du cours la déclare explicitement pour React Native.
import { Persistence, ReactNativeAsyncStorage } from "firebase/auth";

declare module "firebase/auth" {
  export function getReactNativePersistence(
    storage: ReactNativeAsyncStorage,
  ): Persistence;
}