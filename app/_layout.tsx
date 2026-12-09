import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RecipeProvider } from '../src/store';
import { colors, fonts } from '../src/theme';

export default function RootLayout() {
  // 커스텀 폰트는 fontWeight로 굵기가 바뀌지 않으므로(특히 Android) 글꼴마다 이름을 따로 등록한다.
  // iOS는 파일 속 PostScript 이름을 쓰므로 이름과 파일명을 PostScript 이름에 맞춰 두었다.
  const [fontsLoaded, fontError] = useFonts({
    [fonts.display]: require('../assets/fonts/Jua-Regular.ttf'),
    [fonts.body]: require('../assets/fonts/GowunDodum-Regular.ttf'),
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <RecipeProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
            animation: 'fade',
          }}
        />
      </RecipeProvider>
    </SafeAreaProvider>
  );
}
