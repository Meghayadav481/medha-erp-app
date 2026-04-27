import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Admission() {
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");

  const [showEnrollPicker, setShowEnrollPicker] = useState(false);
  const [showAcademicPicker, setShowAcademicPicker] = useState(false);

  const [enrollmentDate, setEnrollmentDate] = useState(new Date());
  const [academicDate, setAcademicDate] = useState(new Date());

  const [image, setImage] = useState<string | null>(null);

  // 🔥 IMAGE PICK FUNCTION
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <LinearGradient colors={["#0f172a", "#020617"]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <Text style={styles.title}>Admission Dashboard</Text>
        <Text style={styles.subtitle}>
          Enrollment analytics and student admission
        </Text>

        {/* SEARCH */}
        <TextInput
          placeholder="Search by student name, ID..."
          placeholderTextColor="#aaa"
          style={styles.input}
          value={search}
          onChangeText={setSearch}
        />

        {/* FILTERS */}
        <Text style={styles.filterTitle}>Filters</Text>

        <View style={styles.filterBox}>
          {/* CLASS */}
          <Text style={styles.label}>Class</Text>
          <View style={styles.picker}>
            <Picker
              selectedValue={selectedClass}
              onValueChange={(itemValue) => setSelectedClass(itemValue)}
            >
              <Picker.Item label="All Classes" value="All" />
              <Picker.Item label="PG" value="PG" />
              <Picker.Item label="Nursery" value="Nursery" />
              <Picker.Item label="LKG" value="LKG" />
              <Picker.Item label="UKG" value="UKG" />
              <Picker.Item label="Class 1" value="1" />
              <Picker.Item label="Class 2" value="2" />
              <Picker.Item label="Class 3" value="3" />
              <Picker.Item label="Class 4" value="4" />
              <Picker.Item label="Class 5" value="5" />
              <Picker.Item label="Class 6" value="6" />
              <Picker.Item label="Class 7" value="7" />
              <Picker.Item label="Class 8" value="8" />
              <Picker.Item label="Class 9" value="9" />
              <Picker.Item label="Class 10" value="10" />
              <Picker.Item label="Class 11" value="11" />
              <Picker.Item label="Class 12" value="12" />
            </Picker>
          </View>

          {/* ENROLLMENT YEAR */}
          <Text style={styles.label}>Enrollment Year</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowEnrollPicker(true)}
          >
            <Text style={{ color: "#fff" }}>
              {enrollmentDate.getFullYear()}
            </Text>
          </TouchableOpacity>

          {showEnrollPicker && (
            <DateTimePicker
              value={enrollmentDate}
              mode="date"
              display="default"
              onChange={(event, date) => {
                setShowEnrollPicker(false);
                if (date) setEnrollmentDate(date);
              }}
            />
          )}

          {/* ACADEMIC YEAR */}
          <Text style={styles.label}>Academic Year</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowAcademicPicker(true)}
          >
            <Text style={{ color: "#fff" }}>
              {academicDate.getFullYear()} - {academicDate.getFullYear() + 1}
            </Text>
          </TouchableOpacity>

          {showAcademicPicker && (
            <DateTimePicker
              value={academicDate}
              mode="date"
              display="default"
              onChange={(event, date) => {
                setShowAcademicPicker(false);
                if (date) setAcademicDate(date);
              }}
            />
          )}
        </View>

        {/* STATS */}
        <View style={styles.row}>
          <Card title="Total Students" value="21" />
          <Card title="New Admissions" value="5" />
        </View>

        <View style={styles.row}>
          <Card
            title="Academic Year"
            value={`${academicDate.getFullYear()}-${
              academicDate.getFullYear() + 1
            }`}
          />
        </View>

        {/* FORM */}
        <Text style={styles.section}>Admission Form</Text>

        {/* PHOTO UPLOAD */}
        <Text style={styles.label}>Student Photo</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <Text style={{ color: "#aaa" }}>Tap to upload photo</Text>
          )}
        </TouchableOpacity>

        {/* STUDENT INFO */}
        <Text style={styles.label}>Full Name *</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Mobile *</Text>
        <TextInput style={styles.input} keyboardType="phone-pad" />

        <Text style={styles.label}>Date of Birth *</Text>
        <TextInput style={styles.input} placeholder="dd-mm-yyyy" />

        {/* CLASS DETAILS */}
        <Text style={styles.section}>Class Details</Text>

        <Text style={styles.label}>Class *</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Section</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Roll Number *</Text>
        <TextInput style={styles.input} />

        {/* PARENT INFO */}
        <Text style={styles.section}>Parent Info</Text>

        <Text style={styles.label}>Parent Name *</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Parent Mobile *</Text>
        <TextInput style={styles.input} keyboardType="phone-pad" />

        <Text style={styles.label}>Address *</Text>
        <TextInput style={styles.input} />

        {/* LOCATION */}
        <Text style={styles.section}>Location</Text>

        <Text style={styles.label}>Village</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>District</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>State</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Country</Text>
        <TextInput style={styles.input} />

        {/* SUBMIT */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Submit Admission</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

function Card({ title, value }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },

  title: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  subtitle: { color: "#aaa", marginBottom: 10 },

  input: {
    backgroundColor: "#1e293b",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  filterTitle: {
    color: "#fff",
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "600",
  },

  filterBox: {
    backgroundColor: "#1e293b",
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
  },

  picker: {
    backgroundColor: "#020617",
    borderRadius: 10,
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },

  card: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
  },

  cardValue: {
    color: "#7b2ff7",
    fontSize: 18,
    fontWeight: "bold",
  },

  cardTitle: {
    color: "#aaa",
    fontSize: 12,
  },

  section: {
    color: "#fff",
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
    fontWeight: "600",
  },

  label: {
    color: "#aaa",
    fontSize: 12,
  },

  uploadBox: {
    height: 120,
    backgroundColor: "#1e293b",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 15,
  },

  button: {
    backgroundColor: "#7b2ff7",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
