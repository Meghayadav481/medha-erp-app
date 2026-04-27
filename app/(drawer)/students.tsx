import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebaseConfig";

export default function Students() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const schoolId = await AsyncStorage.getItem("schoolId");

      if (!schoolId) {
        alert("School not found ❌");
        return;
      }

      const q = query(
        collection(db, "students"),
        where("schoolId", "==", schoolId),
      );

      const snapshot = await getDocs(q);

      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setStudents(list);
    } catch (error) {
      console.log(error);
      alert("Error fetching students ❌");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Students List</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.class}>Class: {item.class}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ color: "#aaa", textAlign: "center" }}>
            No students found
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#020617",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    color: "#fff",
    fontSize: 16,
  },
  class: {
    color: "#aaa",
    fontSize: 14,
  },
});
