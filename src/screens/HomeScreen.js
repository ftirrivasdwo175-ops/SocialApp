import {
  View,
  FlatList,
  StyleSheet,
  Text,
  RefreshControl,
  TextInput,
} from "react-native";

import { useState, useCallback } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { useFocusEffect } from "@react-navigation/native";

import PostCard from "../components/PostCard";

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);

  const [filteredPosts, setFilteredPosts] = useState([]);

  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");

  const [profilePhoto, setProfilePhoto] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadPosts();

      loadProfilePhoto();
    }, []),
  );

  async function loadPosts() {
    const savedPosts = await AsyncStorage.getItem("posts");

    if (savedPosts) {
      const parsedPosts = JSON.parse(savedPosts);

      setPosts(parsedPosts);

      setFilteredPosts(parsedPosts);
    } else {
      setPosts([]);

      setFilteredPosts([]);
    }
  }

  async function loadProfilePhoto() {
    const savedPhoto = await AsyncStorage.getItem("profilePhoto");

    if (savedPhoto) {
      setProfilePhoto(savedPhoto);
    }
  }

  async function onRefresh() {
    setRefreshing(true);

    await loadPosts();

    await loadProfilePhoto();

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }

  function handleSearch(text) {
    setSearch(text);

    const filtered = posts.filter((item) =>
      item.caption?.toLowerCase().includes(text.toLowerCase()),
    );

    setFilteredPosts(filtered);
  }

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Cari postingan..."
        value={search}
        onChangeText={handleSearch}
        style={styles.searchInput}
      />

      {filteredPosts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Postingan tidak ditemukan 😭</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <PostCard
              username={item.username}
              image={item.image}
              caption={item.caption}
              profilePhoto={profilePhoto}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eee",
    padding: 10,
  },

  searchInput: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 18,
    color: "gray",
  },
});
