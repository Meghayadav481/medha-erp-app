import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

import CustomDrawer from "../../components/CustomDrawer";
export default function Layout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: "#0f172a" },
        headerTintColor: "#fff",
        drawerStyle: {
          backgroundColor: "#020617",
          width: 260,
        },
        drawerActiveBackgroundColor: "#7b2ff7",
        drawerActiveTintColor: "#fff",
        drawerInactiveTintColor: "#aaa",
      }}
    >
      <Drawer.Screen
        name="admin"
        options={{
          title: "Dashboard",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="admission"
        options={{
          title: "Admission",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-add-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="students"
        options={{
          title: "Students",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="staff"
        options={{
          title: "Staff",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="attendance"
        options={{
          title: "Attendance",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="checkmark-done-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="schedule"
        options={{
          title: "Schedule",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
