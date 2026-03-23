import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Modal } from "react-native";
import { useDispatch } from "react-redux";
import { logout } from "../src/store/slices/authSlice";

const BG = "#fdf8f0";

export default function LogoutTransition({ visible }) {
  const scale = useRef(new Animated.Value(4)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const dispatch = useDispatch();

  useEffect(() => {
    if (visible) {
      scale.setValue(4);
      rotate.setValue(0);
      opacity.setValue(1);

      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 0.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(rotate, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        dispatch(logout());
      });
    }
  }, [visible]);

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "720deg"],
  });

  return (
    <Modal
      visible={visible}
      transparent={false}
      animationType="none"
      statusBarTranslucent>
      <Animated.View style={[styles.container, { opacity }]}>
        <Animated.Image
          source={require("../assets/aurora.png")}
          style={[styles.logo, { transform: [{ scale }, { rotate: spin }] }]}
          resizeMode="contain"
        />
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 150,
    height: 150,
  },
});
