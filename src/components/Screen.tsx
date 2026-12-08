import type { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from './TopBar';
import { styles } from '../styles';

export function Screen({
  children,
  back = false,
  title,
  titleAccessory,
  bare = false,
}: {
  children: ReactNode;
  back?: boolean;
  title?: string;
  titleAccessory?: string;
  /** 제목 줄 없이 본문만 (레시피 상세처럼 사진이 맨 위에 오는 화면) */
  bare?: boolean;
}) {
  return (
    <View style={styles.screenViewport}>
      <SafeAreaView style={styles.screenFrame} edges={['top']}>
        {bare ? null : <TopBar back={back} title={title} accessory={titleAccessory} />}
        <View style={styles.screenBody}>{children}</View>
      </SafeAreaView>
    </View>
  );
}
