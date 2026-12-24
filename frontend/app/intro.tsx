import React, { useCallback, useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform, AppState, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useVideoPlayer, VideoView } from "expo-video";

import { fonts, radius } from "@/src/theme";
import { storage } from "@/src/utils/storage";
import { INTRO_VIDEO_URI, INTRO_SEEN_KEY } from "@/src/data/videos";

// Shown only on the very first launch: full-screen intro video (cannot be paused), then the main menu.
export default function Intro() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const router = useRouter();
  const done = useRef(false);
  const [playing, setPlaying] = useState(true);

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

  const start = useCallback(() => {
    try {
      player.play();
    } catch {}
  }, [player]);

  useEffect(() => {
    // Mark as seen right away so it never shows again, even if the app is closed mid-video.
    storage.setItem(INTRO_SEEN_KEY, "true");
    const endSub = player.addListener("playToEnd", finish);
    const playSub = player.addListener("playingChange", ({ isPlaying }) => setPlaying(isPlaying));
    // If the system pauses it (app sent to background), resume when coming back.
    const appSub = AppState.addEventListener("change", (s) => {
      if (s === "active" && !done.current) start();
    });
    // Web browsers may block autoplay: detect and show a start button.
    const check = setTimeout(() => setPlaying(player.playing), 1200);
    return () => {
      endSub.remove();
      playSub.remove();
      appSub.remove();
      clearTimeout(check);
    };
  }, [player, finish, start]);

  return (
    <View style={styles.root} testID="intro-screen">
      <StatusBar style="light" hidden />
      <View style={styles.center} pointerEvents="none" testID="intro-video">
        <VideoView
          player={player}
          style={{ width, height }}
          contentFit="contain"
          nativeControls={false}
          fullscreenOptions={{ enable: false }}
          allowsPictureInPicture={false}
          {...(Platform.OS === "android" ? { surfaceType: "textureView" as const } : {})}
        />
      </View>

      {!playing && !done.current ? (
        <Pressable testID="intro-start-button" onPress={start} style={styles.startOverlay}>
          <View style={styles.startCircle}>
            <Ionicons name="play" size={40} color="#fff" />
          </View>
        </Pressable>
      ) : null}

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
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  startOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center" },
  startCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "rgba(255,122,89,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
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
