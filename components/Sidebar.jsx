import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Image,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter, usePathname } from "expo-router";
import { useDispatch } from "react-redux";
import { logout } from "../src/store/slices/authSlice";
import { modules } from "../src/config/modules";
import SidebarFooter from "./SidebarFooter";

const SIDEBAR_WIDTH = 270;
const PRIMARY = "#f37925";
const BG = "#fdf8f0";

const DARK_BG_LEFT = "#0f0f1a";
const DARK_TEXT_PRIMARY = "#d4d0cb";
const DARK_TEXT_SECONDARY = "#a8a49d";
const DARK_TEXT_MUTED = "#a0a0b8";

const ACTIVE_BG = "#fde8d8";
const ACTIVE_BG_DARK = "#2e2e42";

export default function Sidebar({ visible, onClose, isDark, onToggleTheme }) {
  const translateX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const [expandedItem, setExpandedItem] = useState(null);

  const isRouteActive = (route) => {
    if (route === "/(main)") {
      return (
        pathname === "/" ||
        pathname === "/(main)" ||
        pathname === "/index" ||
        pathname === "/(main)/index"
      );
    }
    const normalizedRoute = route.replace("/(main)", "");
    const normalizedPathname = pathname.replace("/(main)", "");
    return normalizedPathname === normalizedRoute;
  };

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.5,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -SIDEBAR_WIDTH,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleNavigate = (route) => {
    if (!route) return;
    router.push(route);
    onClose();
  };

  const toggleExpand = (label) => {
    setExpandedItem((prev) => (prev === label ? null : label));
  };

  const handleLogout = () => {
    dispatch(logout());
    onClose();
  };

  if (!visible) return null;

  return (
    <View style={styles.root}>
      <Animated.View style={[styles.backdrop, { opacity }]}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>

      <Animated.View
        style={[
          styles.sidebar,
          isDark && styles.sidebarDark,
          { transform: [{ translateX }] },
        ]}>
        <View style={styles.sidebarHeader}>
          <Image
            source={require("../assets/aurora.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text
            style={[
              styles.brandAurora,
              isDark && { color: DARK_TEXT_PRIMARY },
            ]}>
            Aurora
          </Text>
          <Text style={styles.brandFeedmill}> Feedmill</Text>
        </View>

        <View style={styles.menuList}>
          {modules.map((item) => {
            const isActive = isRouteActive(item.route);
            const isExpanded = expandedItem === item.label;
            const hasChildren = item.children && item.children.length > 0;
            const iconColor = isActive
              ? PRIMARY
              : isDark
                ? DARK_TEXT_SECONDARY
                : "#666";

            return (
              <View key={item.label}>
                <TouchableOpacity
                  style={[
                    styles.menuItem,
                    isActive &&
                      (isDark
                        ? styles.menuItemActiveDark
                        : styles.menuItemActive),
                  ]}
                  onPress={() =>
                    hasChildren
                      ? toggleExpand(item.label)
                      : handleNavigate(item.route)
                  }>
                  {item.icon(iconColor, 22)}
                  <Text
                    style={[
                      styles.menuLabel,
                      isDark && { color: DARK_TEXT_PRIMARY },
                      isActive && styles.menuLabelActive,
                    ]}>
                    {item.label}
                  </Text>
                  {hasChildren && (
                    <MaterialIcons
                      name={isExpanded ? "expand-more" : "chevron-right"}
                      size={20}
                      color={isDark ? DARK_TEXT_MUTED : "#aaa"}
                      style={styles.chevron}
                    />
                  )}
                </TouchableOpacity>

                {hasChildren &&
                  isExpanded &&
                  item.children.map((child) => {
                    const isChildActive = isRouteActive(child.route);
                    return (
                      <TouchableOpacity
                        key={child.label}
                        style={[
                          styles.subMenuItem,
                          isChildActive &&
                            (isDark
                              ? styles.menuItemActiveDark
                              : styles.menuItemActive),
                        ]}
                        onPress={() => handleNavigate(child.route)}>
                        <Text
                          style={[
                            styles.subMenuLabel,
                            isDark && { color: DARK_TEXT_SECONDARY },
                            isChildActive && styles.menuLabelActive,
                          ]}>
                          {child.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>
            );
          })}
        </View>

        <SidebarFooter
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          onLogout={handleLogout}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    flexDirection: "row",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
  },
  sidebar: {
    width: SIDEBAR_WIDTH,
    height: "100%",
    backgroundColor: BG,
    paddingTop: 16,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  sidebarDark: {
    backgroundColor: DARK_BG_LEFT,
  },
  sidebarHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  logo: {
    width: 36,
    height: 36,
    marginRight: 8,
  },
  brandAurora: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },
  brandFeedmill: {
    fontSize: 14,
    fontWeight: "600",
    color: PRIMARY,
  },
  menuList: {
    marginTop: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 12,
    marginBottom: 2,
  },
  menuItemActive: {
    backgroundColor: ACTIVE_BG,
  },
  menuItemActiveDark: {
    backgroundColor: ACTIVE_BG_DARK,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#555",
    flex: 1,
  },
  menuLabelActive: {
    color: PRIMARY,
    fontWeight: "600",
  },
  chevron: {
    marginLeft: "auto",
  },
  subMenuItem: {
    paddingVertical: 10,
    paddingHorizontal: 48,
    borderRadius: 8,
    marginBottom: 2,
  },
  subMenuLabel: {
    fontSize: 13,
    color: "#666",
    fontWeight: "400",
  },
});
