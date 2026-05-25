import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  Pressable,
  TextInput,
  Alert,
} from "react-native";

import { useState, useEffect } from "react";

import * as ImagePicker from "expo-image-picker";

import * as MediaLibrary from "expo-media-library";

import AsyncStorage from "@react-native-async-storage/async-storage";

import * as Sharing from "expo-sharing";

export default function ProfileScreen() {
  const [profileImage, setProfileImage] = useState(null);

  const [selectedPost, setSelectedPost] = useState(null);

  const [modalVisible, setModalVisible] = useState(false);

  const [image, setImage] = useState(null);

  const [caption, setCaption] = useState("");

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();

    loadProfilePhoto();
  }, []);

  async function loadPosts() {
    const savedPosts = await AsyncStorage.getItem("posts");

    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }

  async function savePosts(data) {
    setPosts(data);

    await AsyncStorage.setItem("posts", JSON.stringify(data));
  }

  async function loadProfilePhoto() {
    const savedPhoto = await AsyncStorage.getItem("profilePhoto");

    if (savedPhoto) {
      setProfileImage(savedPhoto);
    }
  }

  async function saveToGallery(imageUri) {
    try {
      await MediaLibrary.saveToLibraryAsync(imageUri);

      alert("Foto berhasil disimpan");
    } catch (error) {
      console.log(error);
    }
  }

  async function changeProfilePhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      allowsEditing: true,

      aspect: [1, 1],

      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);

      await AsyncStorage.setItem("profilePhoto", result.assets[0].uri);
    }
  }

  function pilihFotoPost() {
    Alert.alert(
      "Tambah Post",

      "Pilih sumber gambar",

      [
        {
          text: "Kamera",
          onPress: bukaKamera,
        },

        {
          text: "Galeri",
          onPress: bukaGaleri,
        },

        {
          text: "Batal",
          style: "cancel",
        },
      ],
    );
  }

  async function bukaGaleri() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      allowsEditing: true,

      aspect: [1, 1],

      quality: 1,
    });

    prosesGambar(result);
  }

  async function bukaKamera() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Izin kamera ditolak");

      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,

      aspect: [1, 1],

      quality: 1,
    });

    prosesGambar(result);
  }

  async function prosesGambar(result) {
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  async function uploadPost() {
    if (!image) {
      alert("Pilih foto dulu");

      return;
    }

    const newPosts = [
      {
        id: Date.now().toString(),

        username: "frivass_22",

        image: image,

        caption: caption,
      },

      ...posts,
    ];

    await savePosts(newPosts);

    alert("Postingan berhasil dibuat");

    setImage(null);

    setCaption("");
  }

  function openPost(post) {
    setSelectedPost(post);

    setModalVisible(true);
  }

  async function deletePost() {
    const filteredPosts = posts.filter((item) => item.id !== selectedPost.id);

    await savePosts(filteredPosts);

    setModalVisible(false);
  }

  let sharingNow = false;

  async function sharePost() {
    if (sharingNow) return;

    try {
      sharingNow = true;

      if (!selectedPost) return;

      const isAvailable = await Sharing.isAvailableAsync();

      if (!isAvailable) {
        alert("Fitur share tidak tersedia");

        return;
      }

      await Sharing.shareAsync(selectedPost.image);
    } catch (error) {
      console.log(error);
    } finally {
      sharingNow = false;
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        numColumns={3}
        ListHeaderComponent={
          <View style={styles.header}>
            <TouchableOpacity onPress={changeProfilePhoto}>
              <Image
                source={{
                  uri: profileImage || "https://i.pravatar.cc/300",
                }}
                style={styles.profileImage}
              />
            </TouchableOpacity>

            <Text style={styles.username}>frivass_22</Text>

            <Text style={styles.bio}>nothing special here</Text>

            <Text style={styles.postText}>{posts.length} Postingan</Text>

            <TouchableOpacity
              style={styles.addPostButton}
              onPress={pilihFotoPost}
            >
              <Text style={styles.addPostText}>+ Tambah Post</Text>
            </TouchableOpacity>

            {image && (
              <View style={styles.uploadContainer}>
                <Image source={{ uri: image }} style={styles.preview} />

                <TextInput
                  placeholder="Tulis caption..."
                  value={caption}
                  onChangeText={setCaption}
                  style={styles.input}
                />

                <TouchableOpacity
                  style={styles.uploadButton}
                  onPress={uploadPost}
                >
                  <Text style={styles.uploadText}>Upload Post</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openPost(item)}>
            <Image source={{ uri: item.image }} style={styles.gridImage} />
          </TouchableOpacity>
        )}
      />

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedPost && (
              <>
                <Image
                  source={{
                    uri: selectedPost.image,
                  }}
                  style={styles.modalImage}
                />

                <Text style={styles.captionText}>{selectedPost.caption}</Text>

                <Pressable style={styles.shareButton} onPress={sharePost}>
                  <Text style={styles.shareText}>Bagikan Post</Text>
                </Pressable>

                <Pressable style={styles.deleteButton} onPress={deletePost}>
                  <Text style={styles.deleteText}>Hapus Post</Text>
                </Pressable>

                <Pressable onPress={() => setModalVisible(false)}>
                  <Text style={styles.closeText}>Tutup</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "white",
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  username: {
    fontSize: 22,
    fontWeight: "bold",
  },

  bio: {
    color: "gray",
    marginTop: 5,
  },

  postText: {
    marginTop: 10,
    fontWeight: "bold",
  },

  addPostButton: {
    marginTop: 20,
    backgroundColor: "#222",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  addPostText: {
    color: "white",
    fontWeight: "bold",
  },

  uploadContainer: {
    width: "100%",
    marginTop: 20,
  },

  preview: {
    width: "100%",
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  uploadButton: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  uploadText: {
    color: "white",
    fontWeight: "bold",
  },

  gridImage: {
    width: 140,
    height: 140,
    margin: 1,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },

  modalImage: {
    width: 300,
    height: 300,
    borderRadius: 10,
  },

  captionText: {
    marginTop: 15,
    fontSize: 16,
  },

  shareButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
  },

  shareText: {
    color: "white",
    fontWeight: "bold",
  },

  deleteButton: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
  },

  deleteText: {
    color: "white",
    fontWeight: "bold",
  },

  closeText: {
    marginTop: 20,
    color: "gray",
  },
});
