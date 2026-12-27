import React, { useState } from "react";
import { Image, Linking, StyleSheet, Text, View } from "react-native";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { useBookedSessions } from "@/hooks/useBookedSessions";
import { useProfileStore } from "@/store/useProfileStore";
import { pickFromLibrary, takePhoto } from "@/services/device";
import { signOut } from "@/services/authApi";
import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/theme";

export default function ProfileScreen() {
  const { session } = useAuth();
  const { bookings } = useBookedSessions();
  const photoUri = useProfileStore((s) => s.photoUri);
  const setPhotoUri = useProfileStore((s) => s.setPhotoUri);
  const queryClient = useQueryClient();
  const [permissionMsg, setPermissionMsg] = useState(
    "Camera permission is asked only when you tap Take photo.",
  );
  const [blocked, setBlocked] = useState(false);

  const checkedIn = bookings.filter((b) => b.checked_in).length;

  const handleLibrary = async () => {
    const uri = await pickFromLibrary();
    if (uri) setPhotoUri(uri);
  };

  const handleCamera = async () => {
    const result = await takePhoto();
    if (result.status === "ok") {
      setPhotoUri(result.uri);
      setBlocked(false);
      setPermissionMsg("Photo updated.");
    } else if (result.status === "denied") {
      setBlocked(!result.canAskAgain);
      setPermissionMsg(
        result.canAskAgain
          ? "Camera permission was denied. Tap Take photo to ask again."
          : "Blocked. Open Settings to allow it.",
      );
    }
  };

  const handleLogout = async () => {
    await signOut();
    queryClient.clear();
  };

  return (
    <View style={styles.c}>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.empty]}>
          <Text style={styles.emptyText}>No photo</Text>
        </View>
      )}
      <Text style={styles.email}>{session?.user.email}</Text>
      <Text style={styles.meta}>
        {bookings.length} bookings · {checkedIn} checked in
      </Text>
      <PrimaryButton title="Choose photo" onPress={handleLibrary} />
      <PrimaryButton
        title="Take photo"
        onPress={handleCamera}
        variant="outline"
      />
      <View style={styles.box}>
        <Text style={styles.boxLabel}>Camera permission</Text>
        <Text style={styles.boxText}>{permissionMsg}</Text>
      </View>
      {blocked && (
        <PrimaryButton
          title="Open Settings"
          onPress={() => Linking.openSettings()}
          variant="yellow"
        />
      )}
      <PrimaryButton title="Log out" onPress={handleLogout} variant="danger" />
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, padding: 20, backgroundColor: colors.bg },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginTop: 8,
  },
  empty: {
    borderWidth: 3,
    borderColor: colors.yellow,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: { color: colors.muted, fontWeight: "600" },
  email: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
    color: colors.text,
  },
  meta: { textAlign: "center", color: colors.muted, marginBottom: 12 },
  box: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  boxLabel: { fontSize: 11, color: colors.muted },
  boxText: { fontWeight: "700", color: colors.text, marginTop: 2 },
});
