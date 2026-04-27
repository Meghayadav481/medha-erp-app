import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 🔥 NEW IMPORTS
import AsyncStorage from "@react-native-async-storage/async-storage";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";

export default function Admin() {
  const router = useRouter();

  // 🔥 STATE
  const [studentCount, setStudentCount] = useState(0);

  // 🔥 FETCH STUDENT COUNT
  const fetchStudentCount = async () => {
    try {
      const schoolId = await AsyncStorage.getItem("schoolId");

      if (!schoolId) return;

      const q = query(
        collection(db, "students"),
        where("schoolId", "==", schoolId),
      );

      const snapshot = await getDocs(q);

      setStudentCount(snapshot.size); // ✅ dynamic count
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 CALL ON LOAD
  useEffect(() => {
    fetchStudentCount();
  }, []);

  return (
    <LinearGradient colors={["#0f172a", "#020617"]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.smallText}>Good Afternoon ✨</Text>
          <Text style={styles.bigText}>Welcome back, Admin 👋</Text>
          <Text style={styles.subText}>
            Here's what's happening at your school today
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/(drawer)/addStudent")}
            style={styles.addButton}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Add Student
            </Text>
          </TouchableOpacity>
        </View>

        {/* STATS CARDS */}
        <View style={styles.grid}>
          <StatCard
            title="Total Students"
            value={studentCount} // 🔥 DYNAMIC
            icon="people"
            color="#10b981"
            onPress={() => router.push("/(drawer)/students")}
          />

          <StatCard
            title="Staff Members"
            value="5"
            icon="person"
            color="#8b5cf6"
          />

          <StatCard
            title="Leave Requests"
            value="0"
            icon="document-text"
            color="#f97316"
          />

          <StatCard
            title="Notifications"
            value="11"
            icon="notifications"
            color="#3b82f6"
          />
        </View>

        {/* QUICK ACTIONS */}
        <Text style={styles.section}>⚡ Quick Actions</Text>

        <View style={styles.grid}>
          <ActionCard title="New Admission" icon="person-add" />
          <ActionCard title="Mark Attendance" icon="checkmark-done" />
          <ActionCard title="View Messages" icon="chatbubble" />
          <ActionCard title="Send Notification" icon="notifications" />
        </View>

        {/* OVERVIEW */}
        <Text style={styles.section}>📅 Today’s Overview</Text>

        <View style={styles.overview}>
          <OverviewItem title="Homework" action="View" />
          <OverviewItem title="Messages" action="Check" />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function StatCard({ title, value, icon, color, onPress }: any) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.card, { borderLeftColor: color }]}
    >
      <Ionicons name={icon} size={22} color={color} />

      <Text numberOfLines={1} style={styles.cardTitle}>
        {title}
      </Text>

      <Text style={styles.cardValue}>{value}</Text>
    </TouchableOpacity>
  );
}

function ActionCard({ title, icon }: any) {
  return (
    <TouchableOpacity style={styles.actionCard}>
      <Ionicons name={icon} size={20} color="#fff" />
      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );
}

function OverviewItem({ title, action }: any) {
  return (
    <View style={styles.overviewCard}>
      <Text style={styles.overviewText}>{title}</Text>
      <Text style={styles.link}>{action} →</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  header: {
    marginBottom: 20,
  },

  smallText: {
    color: "#aaa",
    fontSize: 12,
  },

  bigText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 5,
  },

  subText: {
    color: "#aaa",
    fontSize: 13,
  },

  addButton: {
    backgroundColor: "#7b2ff7",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  section: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
  },

  cardTitle: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 5,
  },

  cardValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 5,
  },

  actionCard: {
    width: "48%",
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 10,
  },

  actionText: {
    color: "#fff",
    marginTop: 5,
    fontSize: 12,
  },

  overview: {
    marginBottom: 20,
  },

  overviewCard: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  overviewText: {
    color: "#fff",
  },

  link: {
    color: "#8b5cf6",
  },
});
