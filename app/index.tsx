import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, Alert, ScrollView, Platform } from "react-native";

export default function Index() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState("");

  const showAlert = (title: string, message: string) => {
    if (Platform.OS === 'web') {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const validateInputs = (): boolean => {
    if (!weight.trim() || !height.trim()) {
      showAlert("Error", "Please enter both weight and height");
      return false;
    }

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (isNaN(weightNum) || isNaN(heightNum)) {
      showAlert("Error", "Please enter valid numbers");
      return false;
    }

    if (weightNum <= 0 || heightNum <= 0) {
      showAlert("Error", "Weight and height must be greater than 0");
      return false;
    }

    if (weightNum > 500) {
      showAlert("Error", "Please enter a valid weight (max 500 kg)");
      return false;
    }

    if (heightNum > 300) {
      showAlert("Error", "Please enter a valid height (max 300 cm)");
      return false;
    }

    return true;
  };

  const calculateBMI = () => {
    if (!validateInputs()) return;

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    // BMI = weight (kg) / (height (m))^2
    const heightInMeters = heightNum / 100;
    const calculatedBMI = weightNum / (heightInMeters * heightInMeters);

    setBmi(Math.round(calculatedBMI * 10) / 10);

    // Determine BMI category
    if (calculatedBMI < 18.5) {
      setBmiCategory("Underweight");
    } else if (calculatedBMI >= 18.5 && calculatedBMI < 25) {
      setBmiCategory("Normal weight");
    } else if (calculatedBMI >= 25 && calculatedBMI < 30) {
      setBmiCategory("Overweight");
    } else {
      setBmiCategory("Obese");
    }

    Alert.alert("Success", `Your BMI is ${calculatedBMI.toFixed(1)}`);
  };

  const clearInputs = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setBmiCategory("");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.container}>
        <Text style={styles.title}>BMI Calculator</Text>

        {/* Weight Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter weight in kg"
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            placeholderTextColor="#999"
          />
        </View>

        {/* Height Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter height in cm"
            value={height}
            onChangeText={setHeight}
            keyboardType="decimal-pad"
            placeholderTextColor="#999"
          />
        </View>

        {/* BMI Result */}
        {bmi !== null && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Your BMI</Text>
            <Text style={styles.bmiValue}>{bmi}</Text>
            <Text style={styles.bmiCategory}>{bmiCategory}</Text>
          </View>
        )}

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.calculateButton} onPress={calculateBMI}>
            <Text style={styles.buttonText}>Calculate</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={clearInputs}>
            <Text style={styles.buttonClearText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
    width: 650,
    maxWidth: "100%",
    marginLeft: "auto",
    marginRight: "auto",
  } as any,
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  } as any,
  inputGroup: {
    width: "100%",
    marginBottom: 20,
  } as any,
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  } as any,
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    color: "#333",
  } as any,
  resultContainer: {
    backgroundColor: "#e8f5e9",
    padding: 20,
    borderRadius: 8,
    marginVertical: 20,
    alignItems: "center",
    width: "100%",
    borderLeftWidth: 4,
    borderLeftColor: "#4caf50",
  } as any,
  resultLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  } as any,
  bmiValue: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#4caf50",
    marginBottom: 8,
  } as any,
  bmiCategory: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  } as any,
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  } as any,
  calculateButton: {
    flex: 1,
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  } as any,
  clearButton: {
    flex: 1,
    backgroundColor: "transparent",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    borderColor: "#ef4444",
    borderWidth: 1,
  } as any,
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  } as any,
  buttonClearText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "600",
  } as any,
};

