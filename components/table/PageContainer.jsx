import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useSelector } from "react-redux";

const PRIMARY = "#f37925";
const PRIMARY_DARK = "#c85c00";

function WifiStatus() {
  const isOffline = useSelector((state) => state.auth.isOffline);

  return (
    <View style={[styles.wifiBadge, isOffline && styles.wifiBadgeOffline]}>
      <MaterialIcons
        name={isOffline ? "wifi-off" : "wifi"}
        size={16}
        color={isOffline ? "rgba(255,255,255,0.5)" : "#00ff84"}
      />
    </View>
  );
}

export default function PageContainer({
  title,
  titleIcon,
  subtitle,
  titleAction,
  actions,
  children,
  isEmpty = false,
  pagination,
  isDark = false,
  onMenuPress,
}) {
  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {(title || actions) && (
        <View style={[styles.header, isDark && styles.headerDark]}>
          <View style={styles.headerLeft}>
            <View style={styles.titleRow}>
              {onMenuPress && (
                <TouchableOpacity onPress={onMenuPress} style={styles.menuBtn}>
                  <Ionicons name="list-outline" size={20} color="#fff" />
                </TouchableOpacity>
              )}
              {titleIcon && <View style={styles.titleIcon}>{titleIcon}</View>}
              <Text style={styles.title}>{title}</Text>
              {titleAction && (
                <View style={styles.titleAction}>{titleAction}</View>
              )}
            </View>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          {actions && (
            <View style={styles.actionsRow}>
              {actions}
              <WifiStatus />
            </View>
          )}
        </View>
      )}

      <ScrollView
        style={styles.body}
        contentContainerStyle={isEmpty && styles.emptyBody}
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>

      {pagination && !isEmpty && (
        <View style={styles.pagination}>{pagination}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fffaf0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  containerDark: {
    backgroundColor: "#1c1c28",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: PRIMARY,
    flexWrap: "wrap",
    gap: 12,
  },
  headerDark: {
    backgroundColor: PRIMARY_DARK,
  },
  headerLeft: {
    flexDirection: "column",
    gap: 2,
    flexShrink: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "nowrap",
  },
  menuBtn: {
    marginRight: 2,
  },
  titleIcon: {
    flexShrink: 0,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
    flexShrink: 1,
  },
  titleAction: {
    flexShrink: 0,
  },
  subtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  wifiBadge: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  wifiBadgeOffline: {
    // empty — no extra styles needed
  },
  body: {
    flex: 1,
  },
  emptyBody: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pagination: {
    flexShrink: 0,
  },
});
