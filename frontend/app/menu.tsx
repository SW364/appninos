import React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { colors, fonts, spacing, radius } from "@/src/theme";

const SITE_URL = "https://www.calcuverbs.com";

type MenuItem = {
  key: string;
  label: string;
  sub: string;
  icon: keyof typeof Ionicons.glyphMap;
  href: string;
  color: string;
  bg: string;
};

const ITEMS: MenuItem[] = [
  { key: "modules", label: "Módulos", sub: "Los 5 sentidos, Bee y Tita", icon: "grid", href: "/home", color: "#4A7DF0", bg: "#E8F1FC" },
  { key: "videos", label: "Videos", sub: "Introducción, 5 sentidos y Abeja Bee", icon: "play-circle", href: "/videos", color: "#FF6B6B", bg: "#FFE9E9" },
  { key: "notes", label: "Mis Notas", sub: "Tus apuntes personales", icon: "create", href: "/notes", color: "#1FB6A6", bg: "#E4F6F3" },
];

export default function MainMenu() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <LinearGradient colors={[colors.bgTop, colors.bgBottom]} style={styles.flex} testID="main-menu">
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Image
            source={require("../assets/images/club-tita.png")}
            style={styles.logo}
            contentFit="contain"
            testID="main-logo"
          />
          <Text style={styles.hello}>Hola y Bienvenidos a</Text>
          <Text style={styles.brand} testID="main-title">CalcuVerbs T.I.T.A</Text>
        </View>

        <View style={styles.list}>
          {ITEMS.map((it) => (
            <Pressable
              key={it.key}
              testID={`menu-${it.key}`}
              onPress={() => router.push(it.href as any)}
              style={({ pressed }) => [styles.item, pressed && styles.pressed]}
            >
              <View style={[styles.iconCircle, { backgroundColor: it.bg }]}>
                <Ionicons name={it.icon} size={26} color={it.color} />
              </View>
              <View style={styles.flex}>
                <Text style={[styles.itemLabel, { color: it.color }]}>{it.label}</Text>
                <Text style={styles.itemSub}>{it.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color={it.color} />
            </Pressable>
          ))}
        </View>

        <View style={styles.flex} />

        <Pressable
          testID="website-link"
          onPress={() => Linking.openURL(SITE_URL)}
          style={({ pressed }) => [styles.site, pressed && styles.pressed]}
        >
          <Ionicons name="globe-outline" size={18} color={colors.primary} />
          <Text style={styles.siteText}>www.CalcuVerbs.com</Text>
          <Ionicons name="open-outline" size={16} color={colors.inkSoft} />
        </Pressable>
      </ScrollView>
    </LinearGradient>
  );
}

const shadow = { shadowColor: "#8A90A6", shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 };

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: spacing.md },
  hero: { alignItems: "center" },
  logo: { width: "100%", height: 170 },
  hello: { fontFamily: fonts.semibold, fontSize: 16, color: colors.inkSoft, marginTop: spacing.md },
  brand: { fontFamily: fonts.extrabold, fontSize: 28, color: colors.ink, textAlign: "center" },
  list: { marginTop: spacing.lg, gap: spacing.md },
  item: {
    flexDirection: "row", alignItems: "center", gap: spacing.md, backgroundColor: colors.card,
    borderRadius: radius.lg, padding: spacing.md, minHeight: 84, ...shadow,
  },
  pressed: { transform: [{ scale: 0.98 }], opacity: 0.92 },
  iconCircle: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  itemLabel: { fontFamily: fonts.extrabold, fontSize: 20 },
  itemSub: { fontFamily: fonts.semibold, fontSize: 13, color: colors.inkSoft },
  site: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, alignSelf: "center",
    marginTop: spacing.lg, paddingHorizontal: spacing.lg, height: 48, borderRadius: radius.pill, backgroundColor: colors.card, ...shadow,
  },
  siteText: { fontFamily: fonts.extrabold, fontSize: 16, color: colors.primary },
});
