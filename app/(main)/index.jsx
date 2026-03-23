import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../src/store/slices/themeSlice";
import DashboardScreen from "../../src/screens/dashboard/DashboardScreen";

export default function IndexPage() {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDark);

  return (
    <DashboardScreen
      isDark={isDark}
      onToggleTheme={() => dispatch(toggleTheme())}
    />
  );
}
