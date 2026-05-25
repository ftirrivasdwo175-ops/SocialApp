import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

import { useState, useEffect } from "react";

import { Ionicons } from "@expo/vector-icons";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PostCard({ username, image, caption }) {
  const [liked, setLiked] = useState(false);

  const [likes, setLikes] = useState(0);

  const [profilePhoto, setProfilePhoto] = useState(null);

  useEffect(() => {
    loadProfilePhoto();
  }, []);

  async function loadProfilePhoto() {
    const savedPhoto = await AsyncStorage.getItem("profilePhoto");

    if (savedPhoto) {
      setProfilePhoto(savedPhoto);
    }
  }

  function toggleLike() {
    if (liked) {
      setLiked(false);

      setLikes(likes - 1);
    } else {
      setLiked(true);

      setLikes(likes + 1);
    }
  }

  return (
    <View style={styles.card}>

      <View style={styles.header}>
        <View style={styles.profileRow}>
          <Image
            source={{
              uri: profilePhoto || "https://i.pravatar.cc/150",
            }}
            style={styles.profileImage}
          />

          <Text style={styles.username}>{username}</Text>
        </View>
      </View>


      <Image source={{ uri: image }} style={styles.postImage} />


      <View style={styles.actionRow}>
        <TouchableOpacity onPress={toggleLike}>
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={30}
            color={liked ? "red" : "black"}
          />
        </TouchableOpacity>
      </View>


      <Text style={styles.likesText}>{likes} Likes</Text>


      <Text style={styles.caption}>
        <Text style={styles.bold}>{username}</Text> {caption}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    marginBottom: 15,
    borderRadius: 15,
    overflow: "hidden",
  },

  header: {
    padding: 12,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  username: {
    fontWeight: "bold",
    fontSize: 16,
  },

  postImage: {
    width: "100%",
    height: 350,
  },

  actionRow: {
    flexDirection: "row",
    padding: 12,
  },

  likesText: {
    fontWeight: "bold",
    paddingHorizontal: 12,
  },

  caption: {
    paddingHorizontal: 12,
    paddingBottom: 15,
    marginTop: 5,
  },

  bold: {
    fontWeight: "bold",
  },
});
