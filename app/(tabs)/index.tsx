import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useTabBarBottomPadding } from '../../src/components/CustomTabBar';
import { BookArt, ChefHatGlyph, LetterArt } from '../../src/components/Duck';
import { Icon } from '../../src/components/Icon';
import { KitchenScene } from '../../src/components/KitchenScene';
import { Screen } from '../../src/components/Screen';
import { kitchenLetters } from '../../src/mail';
import { useRecipes } from '../../src/store';
import { styles } from '../../src/styles';
import { cardShadow, colors, fonts, radius, TAB_BAR_CONTENT_HEIGHT } from '../../src/theme';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/** 홈 제목 아래 날짜. 예: 12월 9일 수요일 */
function formatToday(date = new Date()) {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${WEEKDAYS[date.getDay()]}요일`;
}

export default function HomeScreen() {
  const { recipes } = useRecipes();
  const [query, setQuery] = useState('');
  const tabBarBottom = useTabBarBottomPadding();

  const search = () => {
    const q = query.trim();
    router.navigate({ pathname: '/recipes', params: { q } });
    setQuery('');
  };

  return (
    <Screen bare>
      <ScrollView
        contentContainerStyle={[home.content, { paddingBottom: TAB_BAR_CONTENT_HEIGHT + tabBarBottom + 24 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={home.header}>
          <View style={home.brand}>
            <Text style={home.title} accessibilityRole="header">오늘의 요리</Text>
            {/* '오' 글자가 요리사 모자를 쓴 것처럼 첫 글자 위에 비스듬히 얹는다 */}
            <View style={home.hat} importantForAccessibility="no-hide-descendants">
              <ChefHatGlyph size={30} />
            </View>
          </View>
          <Text style={home.date}>{formatToday()}</Text>
        </View>

        <View
          style={home.sceneCard}
          accessible
          accessibilityRole="image"
          accessibilityLabel="요리사 모자를 쓴 오리가 주방 식탁에서 레시피 북을 읽고 있어요. 오늘은 뭐 해볼까?"
        >
          <KitchenScene />
          <View style={home.bubble}>
            <Text style={home.bubbleText}>{'오늘은\n뭐 해볼까?'}</Text>
            <View style={home.bubbleTail} />
          </View>
        </View>

        <View style={styles.searchField}>
          <Icon name="search" size={20} color={colors.muted} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={search}
            placeholder="레시피 검색"
            placeholderTextColor={colors.placeholder}
            returnKeyType="search"
            accessibilityLabel="레시피 검색"
          />
        </View>

        <View style={home.quickRow}>
          <Pressable
            style={({ pressed }) => [home.quickCard, pressed && home.pressed]}
            onPress={() => router.navigate('/recipes')}
            accessibilityRole="button"
            accessibilityLabel={`레시피 북, 레시피 ${recipes.length}개. 목록 열기`}
          >
            <View style={home.quickIcon}><BookArt size={38} /></View>
            <View style={home.quickText}>
              <Text style={home.quickTitle}>레시피 북</Text>
              <Text style={home.quickSub}>{recipes.length}개 모음</Text>
            </View>
            <Icon name="chevron" size={16} color={colors.muted} strokeWidth={2.2} />
          </Pressable>
          <Pressable
            style={({ pressed }) => [home.quickCard, pressed && home.pressed]}
            onPress={() => router.push('/mailbox')}
            accessibilityRole="button"
            accessibilityLabel={`오리의 편지함, 편지 ${kitchenLetters.length}통. 요리 팁과 레시피 편지`}
          >
            <View style={home.quickIcon}><LetterArt size={38} /></View>
            <View style={home.quickText}>
              <Text style={home.quickTitle}>편지함</Text>
              <Text style={home.quickSub}>{kitchenLetters.length}통 도착</Text>
            </View>
            <Icon name="chevron" size={16} color={colors.muted} strokeWidth={2.2} />
          </Pressable>
        </View>

        <Pressable
          style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
          onPress={() => router.push('/add/manual')}
          accessibilityRole="button"
        >
          <Icon name="plus" size={20} color={colors.onPrimary} strokeWidth={2.4} />
          <Text style={styles.primaryButtonText}>새 레시피 기록하기</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const home = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 14, gap: 16 },
  // 모자가 제목 위로 튀어나오는 만큼 위를 띄운다
  header: { alignItems: 'center', paddingTop: 26 },
  brand: { position: 'relative' },
  title: { fontFamily: fonts.display, fontSize: 28, lineHeight: 36, color: colors.ink },
  hat: { position: 'absolute', left: -21, top: -27, transform: [{ rotate: '-12deg' }] },
  date: { marginTop: 2, fontFamily: fonts.body, fontSize: 13, color: colors.muted },
  sceneCard: {
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  bubble: {
    position: 'absolute',
    left: '55%',
    top: '27%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: colors.card,
    ...cardShadow,
    shadowOpacity: 0.14,
  },
  bubbleText: { fontFamily: fonts.display, fontSize: 13, lineHeight: 19, color: colors.ink },
  bubbleTail: {
    position: 'absolute',
    left: 10,
    bottom: -5,
    width: 12,
    height: 12,
    backgroundColor: colors.card,
    transform: [{ rotate: '45deg' }],
  },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    ...cardShadow,
  },
  quickIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colors.honeySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickText: { flex: 1, minWidth: 0, gap: 3 },
  quickTitle: { fontFamily: fonts.display, fontSize: 14, color: colors.ink },
  quickSub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted },
  pressed: { opacity: 0.8 },
});
