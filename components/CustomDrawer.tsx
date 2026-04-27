import { Ionicons } from "@expo/vector-icons";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { LinearGradient } from "expo-linear-gradient";
import { router, usePathname } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// 🔥 NEW IMPORTS (IMPORTANT)
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function CustomDrawer(props: any) {
  const path = usePathname();

  return (
    <DrawerContentScrollView
      {...props}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {/* LOGO */}
      <View style={styles.logoRow}>
        <Image
          source={require("../assets/images/medha-logo.png")}
          style={styles.logo}
        />
        <View>
          <Text style={styles.title}>Medha</Text>
          <Text style={styles.subtitle}>Student Management</Text>
        </View>
      </View>

      {/* MENU */}
      <Text style={styles.menuTitle}>MENU</Text>

      <MenuItem
        title="Dashboard"
        icon="home-outline"
        route="/admin"
        active={path === "/admin"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Admission"
        icon="person-add-outline"
        route="/admission"
        active={path === "/admission"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Students"
        icon="people-outline"
        route="/students"
        active={path === "/students"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Staff"
        icon="person-outline"
        route="/staff"
        active={path === "/staff"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Attendance"
        icon="checkmark-done-outline"
        route="/attendance"
        active={path === "/attendance"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Performance"
        icon="stats-chart-outline"
        route="/performance"
        active={path === "/performance"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Schedule"
        icon="calendar-outline"
        route="/schedule"
        active={path === "/schedule"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Homework"
        icon="book-outline"
        route="/homework"
        active={path === "/homework"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Messages"
        icon="chatbubble-outline"
        route="/messages"
        active={path === "/messages"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Notifications"
        icon="notifications-outline"
        route="/notifications"
        active={path === "/notifications"}
        navigation={props.navigation}
      />
      <MenuItem
        title="Leave Requests"
        icon="document-text-outline"
        route="/leaverequests"
        active={path === "/leaverequests"}
        navigation={props.navigation}
      />

      {/* USER CARD */}
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>A</Text>
        </View>
        <View>
          <Text style={styles.userName}>Admin User</Text>
          <Text style={styles.role}>admin</Text>
        </View>
      </View>

      {/* 🔥 LOGOUT BUTTON (FIXED) */}
      <TouchableOpacity
        style={styles.logout}
        onPress={async () => {
          try {
            await signOut(auth); // logout firebase
            router.replace("/login"); // go to login screen
          } catch (error) {
            console.log("Logout error:", error);
          }
        }}
      >
        <Ionicons name="log-out-outline" size={18} color="#aaa" />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

function MenuItem({ title, icon, route, active, navigation }: any) {
  return (
    <TouchableOpacity
      onPress={() => {
        router.replace(route);
        navigation.closeDrawer();
      }}
    >
      {active ? (
        <LinearGradient
          colors={["#7b2ff7", "#f107a3"]}
          style={styles.activeItem}
        >
          <Ionicons name={icon} size={18} color="#fff" />
          <Text style={styles.activeText}>{title}</Text>
        </LinearGradient>
      ) : (
        <View style={styles.item}>
          <Ionicons name={icon} size={18} color="#aaa" />
          <Text style={styles.text}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#020617",
    padding: 15,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    width: 40,
    height: 40,
    marginRight: 10,
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#aaa",
    fontSize: 12,
  },

  menuTitle: {
    color: "#666",
    marginBottom: 10,
    marginTop: 10,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 5,
  },

  text: {
    color: "#aaa",
    marginLeft: 10,
  },

  activeItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 5,
  },

  activeText: {
    color: "#fff",
    marginLeft: 10,
    fontWeight: "bold",
  },

  userCard: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#1e293b",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#7b2ff7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  userName: {
    color: "#fff",
    fontWeight: "bold",
  },

  role: {
    color: "#aaa",
    fontSize: 12,
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },

  logoutText: {
    color: "#aaa",
    marginLeft: 10,
  },
});
