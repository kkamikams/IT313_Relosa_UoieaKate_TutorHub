import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppStack from "@/navigation/AppStack";
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <AppStack />
    </NavigationContainer>
  );
}
