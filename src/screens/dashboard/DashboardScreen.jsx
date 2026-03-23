import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Image,
} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import Sidebar from "../../../components/Sidebar";
import Snackbar from "../../../components/Snackbar";
import { useDispatch, useSelector } from "react-redux";
import { clearWelcomeMessage } from "../../store/slices/authSlice";
import { usePathname } from "expo-router";

const PRIMARY = "#f37925";
const SECONDARY = "#ffc936";
const DARK_BG_MAIN = "#1c1c28";
const DARK_TEXT_PRIMARY = "#d4d0cb";

function WifiStatus({ isDark }) {
  const isOffline = useSelector((state) => state.auth.isOffline);
  return (
    <MaterialIcons
      name={isOffline ? "wifi-off" : "wifi"}
      size={20}
      color={
        isOffline ? (isDark ? "rgba(255,255,255,0.35)" : "#bbb") : "#00cc69"
      }
    />
  );
}

export default function DashboardScreen({ isDark, onToggleTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ visible: false, message: "" });
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(12)).current;
  const catFade = useRef(new Animated.Value(1)).current;
  const snackbarTimer = useRef(null);
  const pathname = usePathname();

  const [currentCat, setCurrentCat] = useState(
    require("../../../assets/black.gif"),
  );

  const dispatch = useDispatch();
  const welcomeMessage = useSelector((state) => state.auth.welcomeMessage);

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(translateAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }, 50);
  }, []);

  useEffect(() => {
    if (welcomeMessage) {
      setSnackbar({ visible: true, message: welcomeMessage });
      if (snackbarTimer.current) clearTimeout(snackbarTimer.current);
      snackbarTimer.current = setTimeout(() => {
        setSnackbar({ visible: false, message: "" });
        dispatch(clearWelcomeMessage());
      }, 3000);
    }
    return () => {
      if (snackbarTimer.current) clearTimeout(snackbarTimer.current);
    };
  }, [welcomeMessage]);

  useEffect(() => {
    Animated.timing(catFade, {
      toValue: 0,
      duration: 350,
      useNativeDriver: true,
    }).start(() => {
      setCurrentCat(
        isDark
          ? require("../../../assets/white.gif")
          : require("../../../assets/black.gif"),
      );
      Animated.timing(catFade, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }).start();
    });
  }, [isDark]);

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => setSidebarOpen(true)}>
          <Ionicons
            name="list-outline"
            size={20}
            color={isDark ? DARK_TEXT_PRIMARY : "#333"}
          />
        </TouchableOpacity>
        <WifiStatus isDark={isDark} />
      </View>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: translateAnim }],
          },
        ]}>
        <Text style={[styles.title, isDark && styles.titleDark]}>
          Dashboard
        </Text>

        <View style={styles.bannerContainer}>
          <View style={styles.banner}>
            <View style={styles.bannerText}>
              <Text style={styles.greeting}>Welcome to</Text>
              <Text style={styles.appName}>
                <Text style={styles.appNameHighlight}>AURORA</Text> FEEDMILL
              </Text>
            </View>
            <View style={styles.themeSection}>
              <Text style={styles.themeQuestion}>
                {"Would you prefer\n"}
                <Text
                  style={[
                    styles.themeWord,
                    { color: isDark ? SECONDARY : "#26263a" },
                  ]}>
                  {isDark ? "light" : "dark"}
                </Text>
                {" mode?"}
              </Text>
              <TouchableOpacity style={styles.themeBtn} onPress={onToggleTheme}>
                <MaterialIcons
                  name={isDark ? "light-mode" : "dark-mode"}
                  size={28}
                  color={isDark ? SECONDARY : "#26263a"}
                />
              </TouchableOpacity>
              <Text style={styles.themeHint}>If yes, click the icon above</Text>
            </View>
          </View>

          <Animated.View style={[styles.catWrapper, { opacity: catFade }]}>
            <Image
              source={currentCat}
              style={styles.catImage}
              resizeMode="contain"
            />
          </Animated.View>
        </View>
      </Animated.View>

      <Sidebar
        visible={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeRoute={pathname}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <Snackbar
        visible={snackbar.visible}
        message={snackbar.message}
        type="success"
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
    backgroundColor: DARK_BG_MAIN,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 6,
    backgroundColor: "#fdf8f0",
  },
  headerDark: {
    backgroundColor: DARK_BG_MAIN,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 10,
  },
  title: {
    marginTop: 5,
    fontSize: 28,
    fontWeight: "700",
    color: PRIMARY,
    letterSpacing: -0.5,
  },
  titleDark: {
    color: SECONDARY,
  },
  bannerContainer: {
    position: "relative",
  },
  banner: {
    backgroundColor: PRIMARY,
    borderRadius: 16,
    padding: 20,
    paddingRight: 180,
    minHeight: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  bannerText: {
    flex: 1,
    gap: 4,
  },
  greeting: {
    fontSize: 16,
    fontWeight: "400",
    color: "rgba(255,255,255,0.85)",
  },
  appName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  appNameHighlight: {
    color: SECONDARY,
  },
  themeSection: {
    alignItems: "center",
    gap: 2,
    marginRight: 16,
  },
  themeQuestion: {
    fontSize: 13,
    color: "#fff",
    textAlign: "center",
    lineHeight: 18,
    fontStyle: "italic",
  },
  themeWord: {
    fontWeight: "700",
    fontStyle: "normal",
  },
  themeBtn: {
    paddingVertical: 4,
  },
  themeHint: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    fontStyle: "italic",
    textAlign: "center",
  },
  catWrapper: {
    position: "absolute",
    right: -10,
    bottom: -30,
    width: 180,
    height: 200,
  },
  catImage: {
    width: "100%",
    height: "100%",
  },
});
