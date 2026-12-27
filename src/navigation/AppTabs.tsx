import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { TabParamList } from "@/navigation/types";
import SessionsScreen from "@/screens/SessionsScreen";
import MyBookingsScreen from "@/screens/MyBookingsScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import { colors } from "@/theme";
import { useBookings } from "@/hooks/useBookings";

const Tab = createBottomTabNavigator<TabParamList>();
const ICONS: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  Sessions: "people",
  MyBookings: "checkmark-circle",
  Profile: "person-circle",
};
export default function AppTabs() {
  const { data: bookings } = useBookings();
  const count = bookings?.length ?? 0;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: "#fff",
        tabBarActiveTintColor: colors.navy,
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen
        name="Sessions"
        component={SessionsScreen}
        options={{
          title: "TutorHub",
        }}
      />
      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{
          title: "My Bookings",
          tabBarLabel: "Bookings",
          tabBarBadge: count > 0 ? count : undefined,
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
