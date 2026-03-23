import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";

const PRIMARY = "#f37925";
const SECONDARY = "#ffc936";
const ROWS_OPTIONS = [5, 10, 25, 50, 100];

export default function TablePagination({
  total = 0,
  page = 1,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  isDark = false,
}) {
  const [showOptions, setShowOptions] = useState(false);
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const from = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const to = Math.min(page * rowsPerPage, total);

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.rowsSection}>
        <Text style={[styles.label, isDark && styles.labelDark]}>
          Rows per page:
        </Text>
        <View style={styles.pickerWrapper}>
          <TouchableOpacity
            style={[styles.pickerBtn, isDark && styles.pickerBtnDark]}
            onPress={() => setShowOptions(!showOptions)}>
            <Text style={[styles.pickerText, isDark && styles.pickerTextDark]}>
              {rowsPerPage}
            </Text>
            <MaterialIcons
              name={showOptions ? "expand-less" : "expand-more"}
              size={16}
              color={isDark ? "rgba(255,255,255,0.7)" : "#555"}
            />
          </TouchableOpacity>
          {showOptions && (
            <View style={[styles.dropdown, isDark && styles.dropdownDark]}>
              {ROWS_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.dropdownItem,
                    opt === rowsPerPage && styles.dropdownItemActive,
                  ]}
                  onPress={() => {
                    onRowsPerPageChange?.(opt);
                    setShowOptions(false);
                  }}>
                  <Text
                    style={[
                      styles.dropdownText,
                      isDark && styles.dropdownTextDark,
                      opt === rowsPerPage && styles.dropdownTextActive,
                    ]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>

      <Text style={[styles.info, isDark && styles.labelDark]}>
        {from}–{to} of {total}
      </Text>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[
            styles.ctrlBtn,
            isDark && styles.ctrlBtnDark,
            page <= 1 && styles.ctrlBtnDisabled,
          ]}
          onPress={() => onPageChange?.(page - 1)}
          disabled={page <= 1}>
          <MaterialIcons
            name="chevron-left"
            size={18}
            color={
              page <= 1
                ? isDark
                  ? "rgba(255,255,255,0.2)"
                  : "#ccc"
                : isDark
                  ? "rgba(255,255,255,0.7)"
                  : "#555"
            }
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.ctrlBtn,
            isDark && styles.ctrlBtnDark,
            page >= totalPages && styles.ctrlBtnDisabled,
          ]}
          onPress={() => onPageChange?.(page + 1)}
          disabled={page >= totalPages}>
          <MaterialIcons
            name="chevron-right"
            size={18}
            color={
              page >= totalPages
                ? isDark
                  ? "rgba(255,255,255,0.2)"
                  : "#ccc"
                : isDark
                  ? "rgba(255,255,255,0.7)"
                  : "#555"
            }
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#e9e2d1",
    backgroundColor: "transparent",
  },
  containerDark: {
    borderTopColor: "rgba(255,255,255,0.07)",
  },
  rowsSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  label: {
    fontSize: 12,
    color: "#888",
  },
  labelDark: {
    color: "rgba(255,255,255,0.45)",
  },
  pickerWrapper: {
    position: "relative",
  },
  pickerBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1.5,
    borderColor: "#e9e2d1",
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  pickerBtnDark: {
    borderColor: "rgba(255,255,255,0.15)",
  },
  pickerText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#262210",
  },
  pickerTextDark: {
    color: "rgba(255,255,255,0.85)",
  },
  dropdown: {
    position: "absolute",
    bottom: 36,
    left: 0,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e9e2d1",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 999,
    overflow: "hidden",
    minWidth: 60,
  },
  dropdownDark: {
    backgroundColor: "#26263a",
    borderColor: "rgba(255,255,255,0.1)",
  },
  dropdownItem: {
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  dropdownItemActive: {
    backgroundColor: "rgba(243,121,37,0.08)",
  },
  dropdownText: {
    fontSize: 13,
    color: "#262210",
  },
  dropdownTextDark: {
    color: "rgba(255,255,255,0.85)",
  },
  dropdownTextActive: {
    color: PRIMARY,
    fontWeight: "600",
  },
  info: {
    fontSize: 12,
    color: "#888",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ctrlBtn: {
    width: 30,
    height: 30,
    borderWidth: 1.5,
    borderColor: "#e9e2d1",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  ctrlBtnDark: {
    borderColor: "rgba(255,255,255,0.15)",
  },
  ctrlBtnDisabled: {
    opacity: 0.35,
  },
});
