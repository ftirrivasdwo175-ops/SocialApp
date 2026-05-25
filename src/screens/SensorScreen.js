import { View, Text, StyleSheet } from "react-native";

import { useState, useEffect } from "react";

import { Accelerometer, Gyroscope } from "expo-sensors";

export default function SensorScreen() {
  const [accel, setAccel] = useState({
    x: 0,
    y: 0,
    z: 0,
  });

  const [gyro, setGyro] = useState({
    x: 0,
    y: 0,
    z: 0,
  });

  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);

    Gyroscope.setUpdateInterval(100);

    const accelSub = Accelerometer.addListener((data) => {
      setAccel(data);

      const magnitude = Math.abs(data.x) + Math.abs(data.y) + Math.abs(data.z);

      setShaking(magnitude > 2.5);
    });

    const gyroSub = Gyroscope.addListener((data) => {
      setGyro(data);
    });

    return () => {
      accelSub.remove();

      gyroSub.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sensor Screen </Text>


      <Text style={styles.text}>Accelerometer</Text>

      <Text style={styles.data}>X: {accel.x.toFixed(2)}</Text>

      <Text style={styles.data}>Y: {accel.y.toFixed(2)}</Text>

      <Text style={styles.data}>Z: {accel.z.toFixed(2)}</Text>


      <Text style={styles.text}>Gyroscope</Text>

      <Text style={styles.data}>X: {gyro.x.toFixed(2)}</Text>

      <Text style={styles.data}>Y: {gyro.y.toFixed(2)}</Text>

      <Text style={styles.data}>Z: {gyro.z.toFixed(2)}</Text>


      <Text
        style={[
          styles.shakeText,

          {
            color: shaking ? "red" : "green",
          },
        ]}
      >
        {shaking ? "SHAKE DETECTED!" : "Normal"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },

  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
  },

  data: {
    fontSize: 16,
    marginTop: 5,
  },

  shakeText: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 40,
  },
});
