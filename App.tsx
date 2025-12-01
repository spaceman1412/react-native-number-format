import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import SimpleNumberFormat from "./SimpleNumberFormat";
import { useState } from "react";

export default function App() {
  const [basicValue, setBasicValue] = useState("");
  const [currencyValue, setCurrencyValue] = useState("");
  const [usdValue, setUsdValue] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <Text style={styles.title}>SimpleNumberFormat Examples</Text>

          {/* Example 1: Basic */}
          <View style={styles.example}>
            <Text style={styles.exampleTitle}>1. Format số cơ bản</Text>
            <SimpleNumberFormat
              placeholder="Nhập số (ví dụ: 1234567)"
              style={styles.input}
              onValueChange={(values) => {
                setBasicValue(values.value);
                console.log("Basic - Formatted:", values.formattedValue);
                console.log("Basic - Raw:", values.value);
              }}
            />
            <Text style={styles.result}>
              Giá trị raw:{" "}
              <Text style={styles.bold}>{basicValue || "(trống)"}</Text>
            </Text>
          </View>

          {/* Example 2: Currency VND */}
          <View style={styles.example}>
            <Text style={styles.exampleTitle}>2. Format tiền tệ Việt Nam</Text>
            <SimpleNumberFormat
              placeholder="Nhập số tiền"
              style={styles.input}
              format={(value) => {
                if (!value) return "";
                return value.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " đ";
              }}
              removeFormatting={(value) => value.replace(/[^0-9]/g, "")}
              onValueChange={(values) => {
                setCurrencyValue(values.value);
                console.log("Currency - Formatted:", values.formattedValue);
              }}
            />
            <Text style={styles.result}>
              Giá trị:{" "}
              <Text style={styles.bold}>
                {currencyValue
                  ? parseInt(currencyValue).toLocaleString("vi-VN") + " đ"
                  : "(trống)"}
              </Text>
            </Text>
          </View>

          {/* Example 3: USD */}
          <View style={styles.example}>
            <Text style={styles.exampleTitle}>3. Format tiền tệ USD</Text>
            <SimpleNumberFormat
              placeholder="Enter amount"
              style={styles.input}
              format={(value) => {
                if (!value) return "";
                return "$" + value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
              }}
              removeFormatting={(value) => value.replace(/[^0-9]/g, "")}
              onValueChange={(values) => {
                setUsdValue(values.value);
                console.log("USD - Formatted:", values.formattedValue);
                console.log("USD - Float:", values.floatValue);
              }}
            />
            <Text style={styles.result}>
              Amount:{" "}
              <Text style={styles.bold}>
                {usdValue
                  ? "$" + parseInt(usdValue).toLocaleString()
                  : "(empty)"}
              </Text>
            </Text>
          </View>

          {/* Example 4: With onChangeText */}
          <View style={styles.example}>
            <Text style={styles.exampleTitle}>4. Sử dụng onChangeText</Text>
            <SimpleNumberFormat
              placeholder="Nhập số"
              style={styles.input}
              onChangeText={(text) => {
                console.log("onChangeText:", text);
              }}
              onValueChange={(values) => {
                console.log("onValueChange:", values);
              }}
            />
          </View>

          {/* Example 5: Custom styling */}
          <View style={styles.example}>
            <Text style={styles.exampleTitle}>5. Custom styling</Text>
            <SimpleNumberFormat
              placeholder="Nhập số"
              style={[styles.input, styles.customInput]}
              onValueChange={(values) => {
                console.log("Custom styled:", values.formattedValue);
              }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    flex: 1,
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  example: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exampleTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  customInput: {
    borderColor: "#007AFF",
    borderWidth: 2,
    backgroundColor: "#f0f8ff",
  },
  result: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  bold: {
    fontWeight: "bold",
    color: "#000",
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
});
