import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../src/store/slices/themeSlice";
import BIRDS from "../../src/screens/birds/Birds";
import ScreenWrapper from "../../components/ScreenWrapper";

export default function BIRDSPage() {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDark);
  return (
    <ScreenWrapper
      isDark={isDark}
      onToggleTheme={() => dispatch(toggleTheme())}>
      {({ onMenuPress }) => <BIRDS isDark={isDark} onMenuPress={onMenuPress} />}
    </ScreenWrapper>
  );
}
