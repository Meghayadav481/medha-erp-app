import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage"; // top import
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet, // ✅ THIS MUST BE HERE
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
// 🔥 FIREBASE
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebaseConfig";

export default function Login() {
  const router = useRouter();

  const [mode, setMode] = useState("otp");
  const [secure, setSecure] = useState(true);
  const [showOtpField, setShowOtpField] = useState(false);

  const [contactType, setContactType] = useState("mobile");
  const [otpMethod, setOtpMethod] = useState("sms");

  // 🔥 NEW STATES
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [schoolCode, setSchoolCode] = useState("");

  // 🔥 SAAS LOGIN FUNCTION
  const handleLogin = async () => {
    if (!schoolCode || !phone) {
      alert("Enter School Code & Mobile");
      return;
    }

    try {
      // 1️⃣ FIND SCHOOL
      const schoolQuery = query(
        collection(db, "schools"),
        where("code", "==", schoolCode),
      );

      const schoolSnap = await getDocs(schoolQuery);

      if (schoolSnap.empty) {
        alert("Invalid School Code ❌");
        return;
      }

      const schoolId = schoolSnap.docs[0].id;

      // ✅ SAVE SCHOOL ID
      await AsyncStorage.setItem("schoolId", schoolId);

      // 2️⃣ FIND USER
      const userQuery = query(
        collection(db, "users"),
        where("phone", "==", phone),
        where("schoolId", "==", schoolId),
      );

      const userSnap = await getDocs(userQuery);

      if (userSnap.empty) {
        alert("User not found in this school ❌");
        return;
      }

      const userData = userSnap.docs[0].data();

      // 3️⃣ ROLE NAVIGATION
      if (userData.role === "admin") {
        router.replace("/(drawer)/admin");
      } else if (userData.role === "teacher") {
        router.replace("/(drawer)/staff");
      } else {
        router.replace("/(drawer)/students");
      }
    } catch (error) {
      console.log(error);
      alert("Login error ❌");
    }
  };

  return (
    <LinearGradient
      colors={["#4c1d95", "#2e1065", "#020617"]}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/medha-logo.png")}
            style={styles.logo}
          />
          <View>
            <Text style={styles.title}>Medha</Text>
            <Text style={styles.subtitle}>Student Management</Text>
          </View>
        </View>

        {/* HEADING */}
        <Text style={styles.heading}>
          Empowering Education,{" "}
          <Text style={styles.highlight}>Simplifying Management</Text>
        </Text>

        <Text style={styles.description}>
          A comprehensive platform to connect parents, teachers, and students
          for a better educational experience
        </Text>

        {/* CARD */}
        <View style={styles.card}>
          {/* 🔥 SCHOOL CODE */}
          <Text style={styles.label}>School Code</Text>
          <View style={styles.inputBox}>
            <Ionicons name="business-outline" size={18} color="#9ca3af" />
            <TextInput
              placeholder="Enter School Code"
              placeholderTextColor="#9ca3af"
              style={styles.inputText}
              value={schoolCode}
              onChangeText={setSchoolCode}
            />
          </View>

          {/* MOBILE */}
          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.inputBox}>
            <Ionicons name="call-outline" size={18} color="#9ca3af" />
            <TextInput
              placeholder="+1234567890"
              placeholderTextColor="#9ca3af"
              style={styles.inputText}
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          {/* OTP INPUT */}
          {showOtpField && (
            <TextInput
              placeholder="Enter OTP"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={otp}
              onChangeText={setOtp}
            />
          )}

          {/* BUTTON */}
          <TouchableOpacity
            onPress={() => {
              if (!showOtpField) {
                if (!phone) {
                  alert("Enter mobile number");
                  return;
                }
                setShowOtpField(true);
                alert("OTP Sent (use 123456)");
              } else {
                if (otp !== "123456") {
                  alert("Invalid OTP ❌");
                  return;
                }
                handleLogin(); // 🔥 SAAS LOGIN
              }
            }}
          >
            <LinearGradient
              colors={["#7b2ff7", "#f107a3"]}
              style={styles.button}
            >
              <Text style={styles.buttonText}>
                {showOtpField ? "Verify OTP" : "Send OTP"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* REGISTER SCHOOL */}
          <TouchableOpacity
            onPress={() => router.push("/(auth)/registerSchool")}
          >
            <Text style={{ color: "#aaa", textAlign: "center", marginTop: 20 }}>
              Register School
            </Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <Text style={styles.new}>NEW TO MEDHA?</Text>
        <TouchableOpacity style={styles.createBtn}>
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            CREATE PARENT ACCOUNT
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 8,
    paddingTop: 50,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    width: 50,
    height: 50,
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

  heading: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "600",
  },

  highlight: {
    color: "#f4c406",
    fontSize: 26,
    fontWeight: "700",
  },

  description: {
    color: "#cbd5f5",
    fontSize: 12,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 25,
    padding: 20,
  },

  label: {
    color: "#cbd5f5",
    fontSize: 12,
    marginBottom: 6,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
  },

  inputText: {
    flex: 1,
    color: "#fff",
    marginLeft: 8,
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.12)",
    padding: 10,
    borderRadius: 10,
    color: "#fff",
    marginTop: 10,
  },

  button: {
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  new: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 25,
  },

  createBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    padding: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
});
