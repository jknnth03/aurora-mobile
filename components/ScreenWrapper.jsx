import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Sidebar from "./Sidebar";
import { usePathname } from "expo-router";

export default function ScreenWrapper({ children, isDark, onToggleTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <SafeAreaView
      style={[styles.container, isDark && styles.containerDark]}
      edges={["bottom", "left", "right"]}>
      <View style={styles.content}>
        {typeof children === "function"
          ? children({ onMenuPress: () => setSidebarOpen(true) })
          : children}
      </View>

      <Sidebar
        visible={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeRoute={pathname}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdf8f0",
  },
  containerDark: {
    backgroundColor: "#1c1c28",
  },
  content: {
    flex: 1,
  },
});
