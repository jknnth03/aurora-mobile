import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import PageContainer from "../../../components/table/PageContainer";
import UniversalTable from "../../../components/table/UniversalTable";
import TablePagination from "../../../components/table/TablePagination";
import {
  TableSearchField,
  ArchivedButton,
} from "../../../components/table/TableSearch";

const PRIMARY = "#f37925";
const ERROR = "#d32f2f";

function RowMenu({ row, isArchived, onArchive, onRestore, isDark }) {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View>
      <TouchableOpacity
        style={styles.moreBtn}
        onPress={() => setMenuVisible(true)}>
        <MaterialIcons
          name="more-vert"
          size={18}
          color={isDark ? "rgba(255,255,255,0.5)" : "#888"}
        />
      </TouchableOpacity>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}>
        <Pressable
          style={styles.menuBackdrop}
          onPress={() => setMenuVisible(false)}>
          <View style={[styles.menuPopup, isDark && styles.menuPopupDark]}>
            {!isArchived ? (
              <>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => setMenuVisible(false)}>
                  <MaterialIcons
                    name="visibility"
                    size={16}
                    color={isDark ? "rgba(255,255,255,0.7)" : "#555"}
                  />
                  <Text
                    style={[
                      styles.menuItemText,
                      isDark && styles.menuItemTextDark,
                    ]}>
                    View
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => setMenuVisible(false)}>
                  <MaterialIcons
                    name="edit"
                    size={16}
                    color={isDark ? "rgba(255,255,255,0.7)" : "#555"}
                  />
                  <Text
                    style={[
                      styles.menuItemText,
                      isDark && styles.menuItemTextDark,
                    ]}>
                    Edit
                  </Text>
                </TouchableOpacity>
                <View
                  style={[styles.menuDivider, isDark && styles.menuDividerDark]}
                />
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => {
                    setMenuVisible(false);
                    onArchive(row);
                  }}>
                  <MaterialIcons name="archive" size={16} color={ERROR} />
                  <Text style={[styles.menuItemText, { color: ERROR }]}>
                    Archive
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setMenuVisible(false);
                  onRestore(row);
                }}>
                <MaterialIcons name="unarchive" size={16} color={PRIMARY} />
                <Text style={[styles.menuItemText, { color: PRIMARY }]}>
                  Restore
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

function ConfirmDialog({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  isDark,
  isDestructive = false,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}>
      <View style={styles.dialogBackdrop}>
        <View style={[styles.dialog, isDark && styles.dialogDark]}>
          <View style={styles.dialogHeader}>
            <MaterialIcons
              name={isDestructive ? "warning" : "help-outline"}
              size={22}
              color={isDestructive ? ERROR : PRIMARY}
            />
            <Text
              style={[styles.dialogTitle, isDark && styles.dialogTitleDark]}>
              {title}
            </Text>
          </View>
          <Text
            style={[styles.dialogMessage, isDark && styles.dialogMessageDark]}>
            {message}
          </Text>
          <View style={styles.dialogActions}>
            <TouchableOpacity
              style={[styles.dialogBtn, isDark && styles.dialogBtnDark]}
              onPress={onCancel}>
              <Text
                style={[
                  styles.dialogBtnText,
                  isDark && styles.dialogBtnTextDark,
                ]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.dialogBtnPrimary,
                isDestructive && styles.dialogBtnDestructive,
              ]}
              onPress={onConfirm}>
              <Text style={styles.dialogBtnPrimaryText}>
                {isDestructive ? "Archive" : "Restore"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const COLUMNS = [
  { key: "checklist_id", label: "Checklist ID", sortable: true, flex: 1 },
  { key: "name", label: "Area / Section", sortable: true, flex: 1.2 },
  {
    key: "item",
    label: "Checklist Items",
    sortable: false,
    flex: 2,
    render: (items, row, isDark) => (
      <Text
        style={[styles.itemsCell, isDark && styles.itemsCellDark]}
        numberOfLines={2}>
        {Array.isArray(items) && items.length > 0
          ? items.map((i) => i.name).join(", ")
          : "—"}
      </Text>
    ),
  },
  {
    key: "type",
    label: "Type",
    sortable: false,
    flex: 0.8,
    render: (_, row, isDark) => {
      const type =
        Array.isArray(row.item) && row.item.length > 0
          ? row.item[0].type
          : null;
      if (!type)
        return (
          <Text style={[styles.tdText, isDark && styles.tdTextDark]}>—</Text>
        );
      const colorMap = {
        Sanitation: { bg: "rgba(2,119,189,0.1)", text: "#0277bd" },
        Safety: { bg: "rgba(46,125,50,0.1)", text: "#2e7d32" },
        Quality: { bg: "rgba(243,121,37,0.1)", text: PRIMARY },
      };
      const color = colorMap[type] ?? {
        bg: "rgba(0,0,0,0.06)",
        text: "#555",
      };
      return (
        <View style={[styles.badge, { backgroundColor: color.bg }]}>
          <Text style={[styles.badgeText, { color: color.text }]}>{type}</Text>
        </View>
      );
    },
  },
];

export default function COBS({ isDark = false, onMenuPress }) {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toArchive, setToArchive] = useState(null);
  const [restoreConfirmOpen, setRestoreConfirmOpen] = useState(false);
  const [toRestore, setToRestore] = useState(null);
  const searchTimer = useRef(null);

  // TODO: Remove this when API is ready
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 2000);
    return () => {
      clearTimeout(t);
      if (searchTimer.current) clearTimeout(searchTimer.current);
    };
  }, []);

  // TODO: Replace with RTK Query when API is ready
  // const { data, isFetching } = useGetCobsQuery({
  //   status: showArchived ? 0 : 1,
  //   search,
  //   page,
  //   per_page: rowsPerPage,
  // });
  // const filteredData = data?.data?.data ?? [];
  // const total = data?.data?.total ?? 0;
  // const isLoading = isFetching;
  // const paginatedData = filteredData;

  const filteredData = [];
  const total = 0;
  const paginatedData = [];

  const handleSort = (key, order) => {
    setSortBy(key);
    setSortOrder(order);
    setPage(1);
  };

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
    setIsLoading(true);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => setIsLoading(false), 1000);
  };

  const handleRowsPerPage = (val) => {
    setRowsPerPage(val);
    setPage(1);
  };

  const handleArchivedToggle = () => {
    setShowArchived((prev) => !prev);
    setPage(1);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const columnsWithDark = COLUMNS.map((col) =>
    col.render
      ? { ...col, render: (val, row) => col.render(val, row, isDark) }
      : col,
  );

  return (
    <>
      <PageContainer
        title="COBS Forms"
        titleIcon={<MaterialIcons name="sanitizer" size={18} color="#fff" />}
        isDark={isDark}
        onMenuPress={onMenuPress}
        isEmpty={!isLoading && paginatedData.length === 0}
        titleAction={
          <TouchableOpacity style={styles.addBtn}>
            <MaterialIcons name="add" size={16} color={PRIMARY} />
            <Text style={styles.addBtnText}>Add COBS Form</Text>
          </TouchableOpacity>
        }
        actions={
          <View style={styles.headerActions}>
            <ArchivedButton
              active={showArchived}
              onPress={handleArchivedToggle}
              isDark={isDark}
            />
            <TableSearchField
              value={search}
              onChange={handleSearch}
              placeholder="Search COBS forms..."
              isDark={isDark}
            />
          </View>
        }
        pagination={
          <TablePagination
            total={total}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={handleRowsPerPage}
            isDark={isDark}
          />
        }>
        <UniversalTable
          columns={columnsWithDark}
          data={paginatedData}
          isLoading={isLoading}
          skeletonRows={6}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
          isDark={isDark}
          actions={(row) => (
            <RowMenu
              row={row}
              isArchived={showArchived}
              onArchive={(r) => {
                setToArchive(r);
                setConfirmOpen(true);
              }}
              onRestore={(r) => {
                setToRestore(r);
                setRestoreConfirmOpen(true);
              }}
              isDark={isDark}
            />
          )}
        />
      </PageContainer>

      <ConfirmDialog
        visible={confirmOpen}
        title="Archive COBS Form"
        message={`Are you sure you want to archive "${toArchive?.name}"? This will set the form as inactive.`}
        onConfirm={() => {
          setConfirmOpen(false);
          setToArchive(null);
        }}
        onCancel={() => {
          setConfirmOpen(false);
          setToArchive(null);
        }}
        isDark={isDark}
        isDestructive
      />

      <ConfirmDialog
        visible={restoreConfirmOpen}
        title="Restore COBS Form"
        message={`Are you sure you want to restore "${toRestore?.name}"? This will set it back to active.`}
        onConfirm={() => {
          setRestoreConfirmOpen(false);
          setToRestore(null);
        }}
        onCancel={() => {
          setRestoreConfirmOpen(false);
          setToRestore(null);
        }}
        isDark={isDark}
        isDestructive={false}
      />
    </>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  addBtnText: {
    color: PRIMARY,
    fontSize: 13,
    fontWeight: "600",
  },
  moreBtn: {
    width: 30,
    height: 30,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  menuBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  menuPopup: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 6,
    minWidth: 160,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
  },
  menuPopupDark: {
    backgroundColor: "#26263a",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  menuItemText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
  },
  menuItemTextDark: {
    color: "rgba(255,255,255,0.85)",
  },
  menuDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 4,
  },
  menuDividerDark: {
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  dialogBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  dialog: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
  dialogDark: {
    backgroundColor: "#26263a",
  },
  dialogHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  dialogTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },
  dialogTitleDark: {
    color: "#d4d0cb",
  },
  dialogMessage: {
    fontSize: 13,
    color: "#555",
    lineHeight: 20,
    marginBottom: 24,
  },
  dialogMessageDark: {
    color: "rgba(255,255,255,0.6)",
  },
  dialogActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  dialogBtn: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
  },
  dialogBtnDark: {
    borderColor: "rgba(255,255,255,0.15)",
  },
  dialogBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
  },
  dialogBtnTextDark: {
    color: "rgba(255,255,255,0.7)",
  },
  dialogBtnPrimary: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: PRIMARY,
  },
  dialogBtnDestructive: {
    backgroundColor: ERROR,
  },
  dialogBtnPrimaryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
  },
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
  },
  itemsCell: {
    fontSize: 13,
    color: "#262210",
  },
  itemsCellDark: {
    color: "rgba(255,255,255,0.85)",
  },
  tdText: {
    fontSize: 13,
    color: "#262210",
  },
  tdTextDark: {
    color: "rgba(255,255,255,0.85)",
  },
});
