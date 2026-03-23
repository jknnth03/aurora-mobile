import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  ActivityIndicator,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useDispatch, useSelector } from "react-redux";
import { login, clearError } from "../../store/slices/authSlice";

const PRIMARY = "#f37925";
const BG = "#fdf8f0";
const ERROR_COLOR = "#e53935";

function FloatingInput({
  label,
  value,
  onChangeText,
  secureTextEntry,
  editable,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const labelAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(labelAnim, {
      toValue: isFocused || value ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelTop = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [14, -10],
  });
  const labelSize = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [15, 12],
  });
  const labelColor = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#aaa", error ? ERROR_COLOR : isFocused ? PRIMARY : "#aaa"],
  });

  const isFloated = isFocused || !!value;
  const borderColor = error ? ERROR_COLOR : isFocused ? PRIMARY : "#ddd";

  return (
    <View style={{ marginBottom: 4 }}>
      <View style={[floatStyles.wrapper, { borderColor }]}>
        <Animated.Text
          style={[
            floatStyles.label,
            { top: labelTop, fontSize: labelSize, color: labelColor },
            isFloated && { backgroundColor: BG, paddingHorizontal: 4 },
          ]}>
          {label}{" "}
          <Text style={{ color: error ? ERROR_COLOR : PRIMARY }}>*</Text>
        </Animated.Text>

        <View style={floatStyles.inputRow}>
          <MaterialIcons
            name={leftIcon}
            size={20}
            color={error ? ERROR_COLOR : isFocused ? PRIMARY : "#aaa"}
            style={floatStyles.leftIcon}
          />
          <TextInput
            style={floatStyles.input}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            autoCapitalize="none"
            placeholderTextColor="transparent"
            editable={editable}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          {rightIcon && (
            <TouchableOpacity
              onPress={onRightIconPress}
              style={floatStyles.rightIcon}>
              <MaterialIcons name={rightIcon} size={20} color="#aaa" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {error ? (
        <View style={floatStyles.errorRow}>
          <MaterialIcons name="warning" size={13} color={ERROR_COLOR} />
          <Text style={floatStyles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const floatStyles = StyleSheet.create({
  wrapper: {
    borderWidth: 1.5,
    borderRadius: 8,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    height: 52,
    justifyContent: "center",
    position: "relative",
  },
  label: {
    position: "absolute",
    left: 40,
    fontWeight: "500",
    zIndex: 1,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  leftIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#222",
    height: "100%",
  },
  rightIcon: {
    padding: 4,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
    marginLeft: 4,
  },
  errorText: {
    fontSize: 12,
    color: ERROR_COLOR,
    fontWeight: "500",
  },
});

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({
    username: "",
    password: "",
  });

  const dispatch = useDispatch();
  const { isLoading, error, isOffline } = useSelector((state) => state.auth);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, []);

  const validate = () => {
    const errors = { username: "", password: "" };
    let valid = true;

    if (!username.trim()) {
      errors.username = "Username is required.";
      valid = false;
    }
    if (!password.trim()) {
      errors.password = "Password is required.";
      valid = false;
    }

    setFieldErrors(errors);
    return valid;
  };

  const handleLogin = () => {
    if (!validate()) return;
    dispatch(login({ username, password }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />

      <View style={styles.rightPanel}>
        <View style={styles.logoSection}>
          <View style={styles.logoRow}>
            <Image
              source={require("../../../assets/aurora.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <View style={styles.brandText}>
              <Text style={styles.brandAurora}>Aurora</Text>
              <Text style={styles.brandFeedmill}> Feedmill</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>User Login</Text>
        </View>

        {isOffline && (
          <View style={styles.offlineBadge}>
            <MaterialIcons name="wifi-off" size={14} color="#fff" />
            <Text style={styles.offlineText}>Offline Mode</Text>
          </View>
        )}

        {error && (
          <View style={styles.errorBadge}>
            <MaterialIcons name="error-outline" size={14} color="#fff" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <View style={styles.form}>
          <FloatingInput
            label="Username"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              if (fieldErrors.username)
                setFieldErrors((p) => ({ ...p, username: "" }));
            }}
            editable={!isLoading}
            error={fieldErrors.username}
            leftIcon="person"
          />

          <View style={{ marginTop: 16 }}>
            <FloatingInput
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (fieldErrors.password)
                  setFieldErrors((p) => ({ ...p, password: "" }));
              }}
              secureTextEntry={!showPassword}
              editable={!isLoading}
              error={fieldErrors.password}
              leftIcon="lock"
              rightIcon={showPassword ? "visibility" : "visibility-off"}
              onRightIconPress={() => setShowPassword(!showPassword)}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.loginButton, isLoading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginText}>LOGIN</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footer}>© 2026 MIS. All rights reserved.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  rightPanel: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 32,
    justifyContent: "center",
  },
  logoSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  logo: {
    width: 48,
    height: 48,
    marginRight: 10,
  },
  brandText: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  brandAurora: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    letterSpacing: 0.5,
  },
  brandFeedmill: {
    fontSize: 16,
    fontWeight: "600",
    color: PRIMARY,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#333",
  },
  offlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f39c12",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  offlineText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  errorBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#e74c3c",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  errorText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    flex: 1,
  },
  form: {
    marginBottom: 28,
  },
  loginButton: {
    backgroundColor: PRIMARY,
    borderRadius: 8,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 24,
  },
  loginText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 2,
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    color: "#aaa",
  },
});
