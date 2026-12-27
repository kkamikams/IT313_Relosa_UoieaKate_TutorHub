import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useAuth } from "@/context/AuthContext";
import { useFilterStore } from "@/store/useFilterStore";
import { useProfileStore } from "@/store/useProfileStore";
import AppStack from "@/navigation/AppStack";
import AuthStack from "@/navigation/AuthStack";
import SplashScreen from "@/screens/SplashScreen";

function useStoresReady(): boolean {
  const check = () =>
    useFilterStore.persist.hasHydrated() &&
    useProfileStore.persist.hasHydrated();
  const [ready, setReady] = useState(check());

  useEffect(() => {
    const update = () => setReady(check());
    const off1 = useFilterStore.persist.onFinishHydration(update);
    const off2 = useProfileStore.persist.onFinishHydration(update);
    update();
    return () => {
      off1();
      off2();
    };
  }, []);

  return ready;
}

export default function RootNavigator() {
  const { session, loading } = useAuth();
  const storesReady = useStoresReady();

  if (loading || !storesReady) return <SplashScreen />;

  return (
    <NavigationContainer>
      {session ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
