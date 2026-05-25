import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function NotificationScreen() {
  function kirimNotifikasi() {
    Alert.alert("Halo dari SocialApp!", "Ini simulasi notifikasi lokal", [
      { text: "OK" },
    ]);
  }

  function simulasiChat() {
    Alert.alert("Chat Masuk", "SocialApp mengirim pesan baru", [
      { text: "Lihat" },
      { text: "Tutup", style: "cancel" },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifikasi</Text>

      <TouchableOpacity style={styles.button} onPress={kirimNotifikasi}>
        <Text style={styles.buttonText}>Kirim Notifikasi</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonBlue} onPress={simulasiChat}>
        <Text style={styles.buttonText}>Simulasi Chat Masuk</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  button: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
  },
  buttonBlue: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "bold" },
});
