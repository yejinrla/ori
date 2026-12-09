import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { styles } from '../styles';
import { TabIcon, type TabIconName } from './TabIcon';

const tabItems: { name: string; label: string; icon: TabIconName }[] = [
  { name: 'index', label: '홈', icon: 'home' },
  { name: 'recipes', label: '레시피북', icon: 'book' },
  { name: 'calendar', label: '캘린더', icon: 'calendar' },
  { name: 'mypage', label: '마이', icon: 'person' },
];

/** 하단 safe area 포함 패딩. 목록의 + 버튼도 같은 값을 쓴다. */
export function useTabBarBottomPadding() {
  const insets = useSafeAreaInsets();
  return Math.max(insets.bottom, 12);
}

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const activeName = state.routes[state.index]?.name;
  const bottomPadding = useTabBarBottomPadding();

  return (
    <View style={styles.bottomNavShell}>
      <View style={[styles.bottomNav, { paddingBottom: bottomPadding }]} accessibilityRole="tablist">
        {tabItems.map(({ name, label, icon }) => {
          const active = activeName === name;
          return (
            <Pressable
              key={name}
              onPress={() => navigation.navigate(name)}
              style={styles.navItem}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={label}
            >
              <TabIcon name={icon} active={active} />
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
