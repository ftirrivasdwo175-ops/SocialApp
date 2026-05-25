import { View, TouchableOpacity, StyleSheet, Text, Image } from "react-native";

import { CameraView, useCameraPermissions } from "expo-camera";

import { useRef, useState } from "react";

import { Ionicons } from "@expo/vector-icons";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [facing, setFacing] = useState("back");

  const [flash, setFlash] = useState("off");

  const [photo, setPhoto] = useState(null);

  const cameraRef = useRef(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Kamera membutuhkan izin</Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>Izinkan Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function toggleCameraType() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }


  function toggleFlash() {
    setFlash((current) => (current === "off" ? "on" : "off"));
  }


  async function takePicture() {
    if (!cameraRef.current) return;

    const result = await cameraRef.current.takePictureAsync();

    setPhoto(result.uri);
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        flash={flash}
        ref={cameraRef}
      >

        <View style={styles.topBar}>
          <Text style={styles.topText}>SocCam</Text>
        </View>


        {photo && <Image source={{ uri: photo }} style={styles.preview} />}


        <View style={styles.bottomBar}>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={toggleCameraType}
          >
            <Ionicons name="camera-reverse" size={34} color="white" />
          </TouchableOpacity>


          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
            <View style={styles.captureInner} />
          </TouchableOpacity>


          <TouchableOpacity style={styles.iconButton} onPress={toggleFlash}>
            <Ionicons
              name={flash === "off" ? "flash-off" : "flash"}
              size={30}
              color={flash === "off" ? "white" : "yellow"}
            />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  camera: {
    flex: 1,
  },

  topBar: {
    position: "absolute",

    top: 60,

    width: "100%",

    alignItems: "center",
  },

  topText: {
    color: "white",

    fontSize: 22,

    fontWeight: "bold",

    backgroundColor: "rgba(0,0,0,0.4)",

    paddingHorizontal: 15,

    paddingVertical: 8,

    borderRadius: 20,
  },

  bottomBar: {
    position: "absolute",

    bottom: 40,

    width: "100%",

    flexDirection: "row",

    justifyContent: "space-around",

    alignItems: "center",
  },

  iconButton: {
    backgroundColor: "rgba(0,0,0,0.4)",

    padding: 15,

    borderRadius: 50,
  },

  captureButton: {
    width: 85,

    height: 85,

    borderRadius: 50,

    borderWidth: 5,

    borderColor: "white",

    justifyContent: "center",

    alignItems: "center",
  },

  captureInner: {
    width: 65,

    height: 65,

    borderRadius: 50,

    backgroundColor: "white",
  },

  preview: {
    position: "absolute",

    top: 120,

    right: 20,

    width: 100,

    height: 150,

    borderRadius: 15,

    borderWidth: 2,

    borderColor: "white",
  },

  permissionContainer: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "black",
  },

  permissionText: {
    color: "white",

    fontSize: 18,

    marginBottom: 20,
  },

  permissionButton: {
    backgroundColor: "#007AFF",

    paddingVertical: 12,

    paddingHorizontal: 20,

    borderRadius: 10,
  },

  permissionButtonText: {
    color: "white",

    fontWeight: "bold",
  },
});
