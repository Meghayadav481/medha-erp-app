import { useRouter } from "expo-router";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../../firebaseConfig"; // your firebase file

export default function RegisterSchool() {
  const router = useRouter();

  const [schoolName, setSchoolName] = useState("");
  const [adminName, setAdminName] = useState("");
  const [phone, setPhone] = useState("");

  // 🔑 generate simple school code
  const generateCode = () => {
    return (
      schoolName.slice(0, 3).toUpperCase() +
      Math.floor(100 + Math.random() * 900)
    );
  };

  const handleRegister = async () => {
    if (!schoolName || !adminName || !phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      const code = generateCode();

      // 🔥 create school
      const schoolRef = await addDoc(collection(db, "schools"), {
        name: schoolName,
        code: code,
        createdAt: new Date(),
      });

      const schoolId = schoolRef.id;

      // 🔥 create admin user
      await addDoc(collection(db, "users"), {
        name: adminName,
        phone: phone,
        role: "admin",
        schoolId: schoolId,
      });

      alert(`School created! Your code: ${code}`);

      router.replace("/(auth)/login");
    } catch (error) {
      console.log(error);
      alert("Error creating school");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register School</Text>

      <TextInput
        placeholder="School Name"
        style={styles.input}
        value={schoolName}
        onChangeText={setSchoolName}
      />

      <TextInput
        placeholder="Admin Name"
        style={styles.input}
        value={adminName}
        onChangeText={setAdminName}
      />

      <TextInput
        placeholder="Mobile Number"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={{ color: "#fff" }}>Create School</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0f172a",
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
