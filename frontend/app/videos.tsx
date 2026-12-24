import React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useVideoPlayer, VideoView } from "expo-video";
import { Image } from "expo-image";

import { colors, fonts, spacing, radius } from "@/src/theme";

type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  bg: string;
  uri: string;
};

const LESSONS: Lesson[] = [
  {
    id: "v1",
    title: "Introducción",
    subtitle: "Bienvenidos a CalcuVerbs T.I.T.A",
    emoji: "🎬",
    color: "#4A7DF0",
    bg: "#E8F1FC",
    uri: "https://customer-assets-0z36b82j.emergentagent.net/job_calcuverbs-app--7brv4vwj/artifacts/0fdc7b3bf4fa6fbc_WhatsApp%20Video%202026-12-23%20at%209.14.57%20PM.mp4",
  },
  {
    id: "v2",
    title: "5 sentidos",
    subtitle: "See, touch, smell, taste, hear",
    emoji: "👀",
    color: "#1FB6A6",
    bg: "#E4F6F3",
    uri: "https://customer-assets-0z36b82j.emergentagent.net/job_b187af09-2f94-4495-a1c6-74e0a7d94717/artifacts/f1fb6a025b767ae4_WhatsApp%20Video%202026-12-23%20at%208.52.47%20PM.mp4",
  },
  {
    id: "v3",
    title: "Abeja Bee",
    subtitle: "Aprende inglés jugando",
    emoji: "🐝",
    color: "#EC4899",
    bg: "#FCE7F1",
    uri: "https://customer-assets-0z36b82j.emergentagent.net/job_b187af09-2f94-4495-a1c6-74e0a7d94717/artifacts/20c53189875c206c_WhatsApp%20Video%202026-12-23%20at%208.52.48%20PM.mp4",
  },
];

function VideoCard({ lesson }: { lesson: Lesson }) {
  const player = useVideoPlayer(lesson.uri, (p) => {
    p.loop = false;
  });

  return (
    <View style={[styles.card, { backgroundColor: lesson.bg }]} testID={`video-card-${lesson.id}`}>
      <View style={styles.cardHeader}>
        <View style={[styles.emojiCircle, { backgroundColor: lesson.color }]}>
          <Text style={styles.emoji}>{lesson.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: lesson.color }]}>{lesson.title}</Text>
          <Text style={styles.cardSubtitle}>{lesson.subtitle}</Text>
        </View>
      </View>
      <VideoView
        testID={`video-player-${lesson.id}`}
        player={player}
        style={styles.video}
        fullscreenOptions={{ enable: true, orientation: "default", autoExitOnRotate: false }}
        allowsPictureInPicture
        nativeControls
      />
    </View>
  );
}

export default function Videos() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <LinearGradient colors={[colors.bgTop, colors.bgBottom]} style={styles.flex}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + spacing.sm,
          paddingBottom: insets.bottom + spacing.xl,
          paddingHorizontal: spacing.md,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable style={styles.roundBtn} onPress={() => (router.canGoBack() ? router.back() : router.replace("/menu"))} testID="back-button">
            <Ionicons name="arrow-back" size={22} color={colors.ink} />
          </Pressable>
          <View style={{ flex: 1 }} />
        </View>

        <Image
          testID="videos-hero"
          source={require("../assets/images/club-tita.png")}
          style={styles.hero}
          contentFit="contain"
        />

        <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
          {LESSONS.map((l) => (
            <VideoCard key={l.id} lesson={l} />
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const shadow = {
  shadowColor: "#8A90A6",
  shadowOpacity: 0.15,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: spacing.sm },
  roundBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  mascot: { fontSize: 48, textAlign: "center" },
  hero: { width: "100%", height: 180, alignSelf: "center", marginTop: spacing.xs, marginBottom: spacing.sm },
  title: { fontFamily: fonts.extrabold, fontSize: 32, color: colors.ink, textAlign: "center" },
  subtitle: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.inkSoft,
    textAlign: "center",
    marginTop: 2,
  },
  card: { borderRadius: radius.xl, padding: spacing.md, ...shadow },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md },
  emojiCircle: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  emoji: { fontSize: 28 },
  cardTitle: { fontFamily: fonts.extrabold, fontSize: 20 },
  cardSubtitle: { fontFamily: fonts.bold, fontSize: 13, color: colors.inkSoft, marginTop: 1 },
  video: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: radius.lg,
    backgroundColor: "#000",
    overflow: "hidden",
  },
});
