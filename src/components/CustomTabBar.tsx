import type { ReactNode } from 'react';
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CalendarTabIcon } from './CalendarTabIcon';
import { MyPageTabIcon } from './MyPageTabIcon';
import { RecipeTabIcon } from './RecipeTabIcon';
import { Icon as AppIcon } from './Icon';
import { styles } from '../styles';
import { colors } from '../theme';

const tabItems = [
  { name: 'index', label: '홈', Icon: HomeTabIcon },
  { name: 'recipes', label: '레시피북', Icon: RecipeTabIcon },
  { name: 'calendar', label: '캘린더', Icon: CalendarTabIcon },
  { name: 'mypage', label: '마이', Icon: MyPageTabIcon },
] as const;

function HomeTabIcon({ color }: { color: string }) {
  return <AppIcon name="bowl" size={24} color={color} />;
}

/** 하단 safe area 포함 패딩. 목록의 + 버튼도 같은 값을 쓴다. */
export function useTabBarBottomPadding() {
  const insets = useSafeAreaInsets();
  return Math.max(insets.bottom, 12);
}

function NavItem({
  icon,
  label,
  active,
  onPress,
}: {
  icon: ReactNode;
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.navItem}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
    >
      <View style={[styles.navIconPill, active && styles.navIconPillActive]}>{icon}</View>
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
    </Pressable>
  );
}

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const activeName = state.routes[state.index]?.name;
  const bottomPadding = useTabBarBottomPadding();

  return (
    <View style={styles.bottomNavShell}>
      <View style={[styles.bottomNav, { paddingBottom: bottomPadding }]} accessibilityRole="tablist">
        {tabItems.map(({ name, label, Icon }) => {
          const active = activeName === name;
          return (
            <NavItem
              key={name}
              icon={<Icon color={active ? colors.ink : colors.muted} />}
              label={label}
              active={active}
              onPress={() => navigation.navigate(name)}
            />
          );
        })}
      </View>
    </View>
  );
}
