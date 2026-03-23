import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../src/store/slices/themeSlice";
import PEST from "../../src/screens/pest/PEST";
import ScreenWrapper from "../../components/ScreenWrapper";

export default function PESTPage() {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDark);
  return (
    <ScreenWrapper
      isDark={isDark}
      onToggleTheme={() => dispatch(toggleTheme())}>
      {({ onMenuPress }) => <PEST isDark={isDark} onMenuPress={onMenuPress} />}
    </ScreenWrapper>
  );
}
