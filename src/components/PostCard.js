import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

import { useState, useEffect } from "react";

import { Ionicons } from "@expo/vector-icons";

import * as MediaLibrary from "expo-media-library";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PostCard({ username, image, caption, profilePhoto }) {
  const storageKey = `likes_${image}`;

  const [liked, setLiked] = useState(false);

  const [likes, setLikes] = useState(0);

  useEffect(() => {
    loadLikes();
  }, []);

  async function loadLikes() {
    const savedLikes = await AsyncStorage.getItem(storageKey);

    const savedLiked = await AsyncStorage.getItem(`${storageKey}_liked`);

    if (savedLikes) {
      setLikes(JSON.parse(savedLikes));
    }

    if (savedLiked) {
      setLiked(JSON.parse(savedLiked));
    }
  }

  async function toggleLike() {
    let newLikes = likes;

    let newLiked = liked;

    if (liked) {
      newLiked = false;

      newLikes = likes - 1;
    } else {
      newLiked = true;

      newLikes = likes + 1;
    }

    setLiked(newLiked);

    setLikes(newLikes);

    await AsyncStorage.setItem(storageKey, JSON.stringify(newLikes));

    await AsyncStorage.setItem(`${storageKey}_liked`, JSON.stringify(newLiked));
  }

  async function saveToGallery() {
    try {
      await MediaLibrary.saveToLibraryAsync(image);

      alert("Foto berhasil disimpan ");
    } catch (error) {
      console.log(error);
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


        <TouchableOpacity style={{ marginLeft: 15 }} onPress={saveToGallery}>
          <Ionicons name="download-outline" size={30} color="black" />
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
    alignItems: "center",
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
