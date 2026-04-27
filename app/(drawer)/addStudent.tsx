import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebaseConfig";

export default function AddStudent() {
  const [name, setName] = useState("");
  const [className, setClassName] = useState("");

  const handleAddStudent = async () => {
    if (!name || !className) {
      alert("Fill all fields");
      return;
    }

    try {
      const schoolId = await AsyncStorage.getItem("schoolId");

      if (!schoolId) {
        alert("School not found ❌");
        return;
      }

      await addDoc(collection(db, "students"), {
        name: name,
        class: className,
        schoolId: schoolId,
        createdAt: new Date(),
      });

      alert("Student added successfully ✅");

      setName("");
      setClassName("");
    } catch (error) {
      console.log(error);
      alert("Error adding student ❌");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Student</Text>

      <TextInput
        placeholder="Student Name"
        placeholderTextColor="#aaa"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Class"
        placeholderTextColor="#aaa"
        style={styles.input}
        value={className}
        onChangeText={setClassName}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddStudent}>
        <Text style={{ color: "#fff", fontWeight: "600" }}>Add Student</Text>
      </TouchableOpacity>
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
  input: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    color: "#fff",
  },
  button: {
    backgroundColor: "#7b2ff7",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },
});
