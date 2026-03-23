import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export const modules = [
  {
    label: "Dashboard",
    icon: (color, size) => (
      <MaterialIcons name="dashboard" size={size} color={color} />
    ),
    route: "/(main)",
  },
  {
    label: "COBS",
    icon: (color, size) => (
      <MaterialIcons name="sanitizer" size={size} color={color} />
    ),
    route: "/(main)/cobs",
  },
  {
    label: "PEST",
    icon: (color, size) => (
      <MaterialIcons name="pest-control" size={size} color={color} />
    ),
    route: "/(main)/pest",
  },
  {
    label: "BIRDS",
    icon: (color, size) => (
      <MaterialIcons name="flutter-dash" size={size} color={color} />
    ),
    route: "/(main)/birds",
  },
];
