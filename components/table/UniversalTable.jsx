import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const PRIMARY = "#f37925";
const SECONDARY = "#ffc936";

function SkeletonCell() {
  return <View style={styles.skeletonCell} />;
}

function NoDataFound() {
  return (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/NoDataFound.gif")}
        style={styles.emptyGif}
        resizeMode="contain"
      />
      <Text style={styles.emptyText}>• No data found •</Text>
    </View>
  );
}

export default function UniversalTable({
  columns = [],
  data,
  isLoading = false,
  skeletonRows = 6,
  actions,
  onSort,
  sortBy,
  sortOrder,
  onRowClick,
  isDark = false,
}) {
  const safeData = Array.isArray(data) ? data : [];
  const [internalSortBy, setInternalSortBy] = useState(null);
  const [internalSortOrder, setInternalSortOrder] = useState("asc");

  const activeSortBy = onSort ? sortBy : internalSortBy;
  const activeSortOrder = onSort ? sortOrder : internalSortOrder;

  const handleSort = (col) => {
    if (!col.sortable) return;
    const isActive = activeSortBy === col.key;
    const newOrder = isActive && activeSortOrder === "asc" ? "desc" : "asc";
    if (onSort) {
      onSort(col.key, newOrder);
    } else {
      setInternalSortBy(col.key);
      setInternalSortOrder(newOrder);
    }
  };

  const sortedData = onSort
    ? safeData
    : [...safeData].sort((a, b) => {
        if (!internalSortBy) return 0;
        const aVal = a[internalSortBy];
        const bVal = b[internalSortBy];
        if (aVal == null) return 1;
        if (bVal == null) return -1;
        const cmp =
          typeof aVal === "string"
            ? aVal.localeCompare(bVal)
            : aVal < bVal
              ? -1
              : aVal > bVal
                ? 1
                : 0;
        return internalSortOrder === "asc" ? cmp : -cmp;
      });

  const showActions = Boolean(actions);
  const isEmpty = !isLoading && sortedData.length === 0;

  if (isEmpty) return <NoDataFound />;

  return (
    <View style={styles.wrap}>
      {/* Header */}
      <View style={[styles.thead, isDark && styles.theadDark]}>
        <View style={styles.row}>
          {columns.map((col) => {
            const isActive = activeSortBy === col.key;
            return (
              <TouchableOpacity
                key={col.key}
                style={[styles.th, { flex: col.flex ?? 1 }]}
                onPress={() => handleSort(col)}
                disabled={!col.sortable}
                activeOpacity={col.sortable ? 0.7 : 1}>
                <View style={styles.thInner}>
                  <Text
                    style={[
                      styles.thText,
                      isDark && styles.thTextDark,
                      isActive && styles.thTextActive,
                      isActive && isDark && styles.thTextActiveDark,
                    ]}>
                    {col.label}
                  </Text>
                  {col.sortable && (
                    <MaterialIcons
                      name={
                        !isActive
                          ? "unfold-more"
                          : activeSortOrder === "asc"
                            ? "arrow-upward"
                            : "arrow-downward"
                      }
                      size={14}
                      color={
                        isActive
                          ? isDark
                            ? SECONDARY
                            : PRIMARY
                          : isDark
                            ? "rgba(255,255,255,0.25)"
                            : "#ccc"
                      }
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
          {showActions && (
            <View style={[styles.th, styles.thActions]}>
              <Text style={[styles.thText, isDark && styles.thTextDark]}>
                Actions
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Body */}
      <View style={styles.tbody}>
        {isLoading
          ? Array.from({ length: skeletonRows }).map((_, ri) => (
              <View
                key={`skel-${ri}`}
                style={[styles.row, styles.tr, isDark && styles.trDark]}>
                {columns.map((col) => (
                  <View
                    key={col.key}
                    style={[styles.td, { flex: col.flex ?? 1 }]}>
                    <View
                      style={[
                        styles.skeletonCell,
                        isDark && styles.skeletonCellDark,
                      ]}
                    />
                  </View>
                ))}
                {showActions && (
                  <View style={[styles.td, styles.tdActions]}>
                    <View
                      style={[
                        styles.skeletonAction,
                        isDark && styles.skeletonCellDark,
                      ]}
                    />
                  </View>
                )}
              </View>
            ))
          : sortedData.map((row, ri) => (
              <TouchableOpacity
                key={row.id ?? ri}
                style={[styles.row, styles.tr, isDark && styles.trDark]}
                onPress={() => onRowClick && onRowClick(row)}
                disabled={!onRowClick}
                activeOpacity={onRowClick ? 0.7 : 1}>
                {columns.map((col) => (
                  <View
                    key={col.key}
                    style={[styles.td, { flex: col.flex ?? 1 }]}>
                    {col.render ? (
                      col.render(row[col.key], row)
                    ) : (
                      <Text
                        style={[styles.tdText, isDark && styles.tdTextDark]}>
                        {row[col.key] ?? "—"}
                      </Text>
                    )}
                  </View>
                ))}
                {showActions && (
                  <TouchableOpacity
                    style={[styles.td, styles.tdActions]}
                    activeOpacity={1}>
                    <View style={styles.actionsRow}>{actions(row)}</View>
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    width: "100%",
  },
  thead: {
    borderBottomWidth: 2,
    borderBottomColor: "#e9e2d1",
  },
  theadDark: {
    borderBottomColor: "rgba(255,255,255,0.1)",
  },
  th: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  thActions: {
    flex: 0,
    width: 80,
  },
  thInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  thText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#888",
    letterSpacing: 0.3,
  },
  thTextDark: {
    color: "rgba(255,255,255,0.5)",
  },
  thTextActive: {
    color: PRIMARY,
  },
  thTextActiveDark: {
    color: SECONDARY,
  },
  tbody: {
    flexDirection: "column",
  },
  tr: {
    borderBottomWidth: 1,
    borderBottomColor: "#e9e2d1",
  },
  trDark: {
    borderBottomColor: "rgba(255,255,255,0.07)",
  },
  td: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  tdActions: {
    flex: 0,
    width: 80,
    alignItems: "center",
  },
  tdText: {
    fontSize: 13,
    color: "#262210",
  },
  tdTextDark: {
    color: "rgba(255,255,255,0.85)",
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  skeletonCell: {
    height: 13,
    width: "60%",
    borderRadius: 6,
    backgroundColor: "rgba(243,121,37,0.12)",
  },
  skeletonCellDark: {
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  skeletonAction: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: "rgba(243,121,37,0.12)",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
  },
  emptyGif: {
    width: 280,
    height: 280,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "600",
    color: PRIMARY,
    letterSpacing: 0.5,
    marginTop: -60,
  },
});
