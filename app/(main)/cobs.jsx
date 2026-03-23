import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../src/store/slices/themeSlice";
import COBS from "../../src/screens/cobs/COBS";
import ScreenWrapper from "../../components/ScreenWrapper";

export default function COBSPage() {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDark);

  return (
    <ScreenWrapper
      isDark={isDark}
      onToggleTheme={() => dispatch(toggleTheme())}>
      {({ onMenuPress }) => <COBS isDark={isDark} onMenuPress={onMenuPress} />}
    </ScreenWrapper>
  );
}
