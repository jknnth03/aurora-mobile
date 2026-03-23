import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Switch,
} from "react-native";
import { useState } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useSelector } from "react-redux";
import LogoutTransition from "./LogoutTransition";

const PRIMARY = "#f37925";
const DARK_BG_PAPER = "#26263a";
const DARK_TEXT_MUTED = "#a0a0b8";
const SIDEBAR_WIDTH = 270;

export default function SidebarFooter({ isDark, onToggleTheme }) {
  const [userMenuVisible, setUserMenuVisible] = useState(false);
  const [logoutVisible, setLogoutVisible] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const isOffline = useSelector((state) => state.auth.isOffline);

  const initials = user
    ? `${user.first_name?.[0] ?? ""}${user.last_name?.[0] ?? ""}`.toUpperCase()
    : "??";

  const fullName = user
    ? `${user.first_name} ${user.last_name}`
    : "Unknown User";
  const role = user?.role?.name ?? "User";

  const handleLogout = () => {
    setUserMenuVisible(false);
    setLogoutVisible(true);
  };

  return (
    <>
      <TouchableOpacity
        style={styles.userSection}
        onPress={() => setUserMenuVisible(true)}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{fullName}</Text>
            <Text
              style={[styles.userRole, isDark && { color: DARK_TEXT_MUTED }]}>
              {role}
            </Text>
          </View>
          {isOffline && (
            <MaterialIcons name="wifi-off" size={16} color="#f39c12" />
          )}
        </View>
      </TouchableOpacity>

      <Modal
        transparent
        visible={userMenuVisible}
        animationType="fade"
        onRequestClose={() => setUserMenuVisible(false)}>
        <TouchableOpacity
          style={styles.modalBackdrop}
          onPress={() => setUserMenuVisible(false)}>
          <View style={[styles.popupMenu, isDark && styles.popupMenuDark]}>
            <View style={styles.popupItem}>
              <MaterialIcons
                name="dark-mode"
                size={18}
                color={isDark ? PRIMARY : "#666"}
              />
              <Text
                style={[styles.popupItemText, isDark && { color: "#d4d0cb" }]}>
                Dark Mode
              </Text>
              <Switch
                value={isDark}
                onValueChange={onToggleTheme}
                trackColor={{ false: "#ddd", true: PRIMARY }}
                thumbColor="#fff"
                style={styles.switch}
              />
            </View>

            <TouchableOpacity style={styles.popupItem} onPress={handleLogout}>
              <MaterialIcons name="logout" size={18} color="#e74c3c" />
              <Text style={styles.popupLogoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <LogoutTransition visible={logoutVisible} />
    </>
  );
}

const styles = StyleSheet.create({
  userSection: {
    marginTop: "auto",
    paddingBottom: 24,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 4,
    paddingVertical: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 13,
    fontWeight: "700",
    color: PRIMARY,
  },
  userRole: {
    fontSize: 12,
    color: "#888",
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 80,
    paddingLeft: 16,
  },
  popupMenu: {
    width: SIDEBAR_WIDTH - 32,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  popupMenuDark: {
    backgroundColor: DARK_BG_PAPER,
  },
  popupItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  popupItemText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    flex: 1,
  },
  switch: {
    marginLeft: "auto",
  },
  popupLogoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e74c3c",
    flex: 1,
  },
});
