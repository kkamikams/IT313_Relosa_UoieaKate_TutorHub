import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppStackParamList } from "@/navigation/types";
import Apptabs from "@/navigation/AppTabs";
import SessionDetailsScreen from "@/SessionDetailsScreen";
import BookSessionScreen from "@/BookSessionScreen";
import { colors } from "@/theme";

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen
        name="Tabs"
        component={AppTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={{ title: "Session" }}
      />
      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{ presentation: "modal", title: "Book a session" }}
      />
    </Stack.Navigator>
  );
}
