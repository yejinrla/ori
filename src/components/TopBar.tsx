import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { styles } from '../styles';
import { Icon } from './Icon';

export function goBackOrHome() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export function TopBar({
  back = false,
  title,
  accessory,
}: {
  back?: boolean;
  title?: string;
  /** 큰 제목 옆에 붙는 보조 텍스트 (예: "3개") */
  accessory?: string;
}) {
  if (!back) {
    return (
      <View style={styles.topBarLarge}>
        <Text style={styles.topBarLargeTitle} accessibilityRole="header">
          {title}
        </Text>
        {accessory ? <Text style={styles.topBarAccessory}>{accessory}</Text> : null}
      </View>
    );
  }

  return (
    <View style={styles.topBar}>
      <Pressable
        onPress={goBackOrHome}
        style={styles.topBarBack}
        accessibilityRole="button"
        accessibilityLabel="뒤로"
      >
        <Icon name="back" size={22} strokeWidth={2.2} />
      </Pressable>
      {title ? (
        <Text style={styles.topBarTitle} accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
      ) : null}
    </View>
  );
}
