import React, { useCallback, useEffect, useRef } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useVideoPlayer, VideoView } from "expo-video";

import { fonts, radius } from "@/src/theme";
import { storage } from "@/src/utils/storage";
import { INTRO_VIDEO_URI, INTRO_SEEN_KEY } from "@/src/data/videos";

// Shown only on the very first launch: full-screen intro video, then the main menu.
export default function Intro() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const done = useRef(false);

  const player = useVideoPlayer(INTRO_VIDEO_URI, (p) => {
    p.loop = false;
    try {
      p.play();
    } catch {}
  });

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    try {
      player.pause();
    } catch {}
    router.replace("/menu");
  }, [player, router]);

  useEffect(() => {
    // Mark as seen right away so it never shows again, even if the app is closed mid-video.
    storage.setItem(INTRO_SEEN_KEY, "true");
    const sub = player.addListener("playToEnd", finish);
    return () => sub.remove();
  }, [player, finish]);

  return (
    <View style={styles.root} testID="intro-screen">
      <StatusBar style="light" hidden />
      <VideoView
        testID="intro-video"
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="contain"
        nativeControls
        fullscreenOptions={{ enable: true }}
      />
      <Pressable
        testID="intro-skip-button"
        onPress={finish}
        hitSlop={8}
        style={({ pressed }) => [styles.skip, { top: insets.top + 12 }, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.skipText}>Saltar</Text>
        <Ionicons name="play-skip-forward" size={16} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  skip: {
    position: "absolute",
    right: 16,
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    backgroundColor: "rgba(0,0,0,0.55)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  skipText: { fontFamily: fonts.extrabold, fontSize: 15, color: "#fff" },
});
