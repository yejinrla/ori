import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RecipeProvider } from '../src/store';
import { colors, fonts } from '../src/theme';

export default function RootLayout() {
  // 커스텀 폰트는 fontWeight로 굵기가 바뀌지 않으므로(특히 Android) 굵기마다 이름을 따로 등록한다.
  const [fontsLoaded, fontError] = useFonts({
    [fonts.regular]: require('../assets/fonts/Pretendard-Regular.otf'),
    [fonts.medium]: require('../assets/fonts/Pretendard-Medium.otf'),
    [fonts.bold]: require('../assets/fonts/Pretendard-Bold.otf'),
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
