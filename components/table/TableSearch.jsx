import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const PRIMARY = "#f37925";
const PRIMARY_DARK = "#c85c00";
const SECONDARY = "#ffc936";
const ERROR = "#d32f2f";

export function TableSearchField({
  value,
  onChange,
  placeholder = "Search...",
  isDark = false,
}) {
  return (
    <View style={[styles.searchField, isDark && styles.searchFieldDark]}>
      <MaterialIcons
        name="search"
        size={18}
        color={isDark ? PRIMARY_DARK : PRIMARY}
        style={styles.searchIcon}
      />
      <TextInput
        style={[styles.searchInput, isDark && styles.searchInputDark]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={isDark ? "rgba(0,0,0,0.35)" : "#bbb"}
      />
      {!!value && (
        <TouchableOpacity onPress={() => onChange("")} style={styles.clearBtn}>
          <MaterialIcons name="close" size={16} color={PRIMARY} />
        </TouchableOpacity>
      )}
    </View>
  );
}

export function TableFilterButton({ onPress, active = false, isDark = false }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.iconBtn, active && styles.iconBtnActive]}>
      <MaterialIcons
        name="filter-list"
        size={18}
        color={active ? ERROR : PRIMARY}
      />
    </TouchableOpacity>
  );
}

export function ArchivedButton({ onPress, active = false, isDark = false }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.archivedBtn, active && styles.archivedBtnActive]}>
      <MaterialIcons
        name="archive"
        size={16}
        color={active ? ERROR : PRIMARY}
      />
      <Text style={[styles.archivedText, active && styles.archivedTextActive]}>
        Archived
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  searchField: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 36,
    width: 200,
    backgroundColor: "#fff",
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#333",
    height: "100%",
  },
  archivedBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  archivedText: {
    fontSize: 13,
    fontWeight: "600",
    color: PRIMARY,
  },
  archivedTextActive: {
    color: ERROR,
  },
});
