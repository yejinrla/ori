import { router } from 'expo-router';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { Icon } from '../../src/components/Icon';
import { Screen } from '../../src/components/Screen';
import { kitchenLetters } from '../../src/mail';
import { useRecipes } from '../../src/store';
import { colors, fonts, radius } from '../../src/theme';

export default function HomeScreen() {
  const { recipes } = useRecipes();
  return (
    <Screen bare>
      <ScrollView contentContainerStyle={home.content} showsVerticalScrollIndicator={false}>
        <View style={home.heading}>
          <Text style={home.eyebrow}>어서 와요, 오늘도</Text>
          <Text style={home.title} accessibilityRole="header">오리의 주방</Text>
          <Text style={home.subtitle}>맛있는 기억이 차곡차곡 쌓이는 곳</Text>
        </View>
        <ImageBackground source={require('../../assets/duck-kitchen.png')} style={home.scene} imageStyle={home.sceneImage} resizeMode="cover" accessibilityLabel="앞치마를 두른 귀여운 오리가 있는 아늑한 주방">
          <View style={home.objects}>
            <Pressable style={({ pressed }) => [home.book, pressed && home.pressed]} onPress={() => router.push('/recipes')} accessibilityRole="button" accessibilityLabel={`내 레시피 북, 레시피 ${recipes.length}개. 목록 열기`}>
              <View style={home.bookSpine} />
              <Text style={home.bookTitle}>{'나의 작은\n레시피 북'}</Text>
              <Icon name="bowl" size={30} color="#FFFAE9" />
              <Text style={home.bookCount}>{recipes.length}개</Text>
              <View style={home.bookRibbon} />
            </Pressable>
            <Pressable style={({ pressed }) => [home.mailbox, pressed && home.pressed]} onPress={() => router.push('/mailbox')} accessibilityRole="button" accessibilityLabel="오리의 편지함 열기. 요리 팁과 레시피 편지">
              <Svg width={78} height={66} viewBox="0 0 78 66">
                <Path d="M37 41v24h8V41" fill="#9F7453" />
                <Path d="M7 44V22C7 10 17 4 29 4h22c12 0 20 8 20 20v20z" fill="#C87960" stroke="#8D5143" strokeWidth={2} />
                <Path d="M7 44V24c0-11 6-18 16-18s16 7 16 18v20" fill="#EAA58B" stroke="#8D5143" strokeWidth={2} />
                <Rect x={14} y={23} width={18} height={14} rx={2} fill="#FFF8E6" />
                <Path d="m14 24 9 7 9-7M53 25V5h13v10H53" stroke="#8D5143" strokeWidth={2} fill="none" />
                <Path d="M54 5h12v10H54" fill="#EEC05E" />
              </Svg>
              <Text style={home.mailboxLabel}>오리의 편지함</Text>
            </Pressable>
          </View>
        </ImageBackground>
        <View style={home.below}>
          <View style={home.speech}><Text style={home.speechText}>오늘은 어떤 맛있는 걸 만들어볼까요?</Text></View>
          <Pressable style={home.letterCard} onPress={() => router.push('/mailbox')} accessibilityRole="button">
            <View style={home.envelope}><Text style={home.envelopeText}>✉</Text></View>
            <View style={home.letterCopy}>
              <Text style={home.letterTitle}>주방에 편지가 도착했어요</Text>
              <Text style={home.letterSubtitle}>요리 팁과 이웃 오리의 레시피, {kitchenLetters.length}통</Text>
            </View>
            <Text style={home.chevron}>›</Text>
          </Pressable>
          <Pressable style={home.addButton} onPress={() => router.push('/add/manual')} accessibilityRole="button">
            <Icon name="plus" size={19} /><Text style={home.addText}>새 레시피 기록하기</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

const home = StyleSheet.create({
  content: { paddingBottom: 110, backgroundColor: '#FFFCF5' },
  heading: { paddingHorizontal: 24, paddingTop: 24, paddingBottom: 18 },
  eyebrow: { fontFamily: fonts.medium, fontSize: 13, color: '#8A7A61', marginBottom: 6 },
  title: { fontFamily: fonts.bold, fontSize: 29, color: colors.ink, letterSpacing: -0.8 },
  subtitle: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 8 },
  scene: { width: '100%', aspectRatio: 3 / 4, justifyContent: 'flex-end' },
  sceneImage: { borderRadius: 24, width: '100%', height: '100%' },
  objects: { position: 'absolute', right: '5%', top: '30%', alignItems: 'center', gap: 24 },
  book: { width: 105, minHeight: 146, borderRadius: 8, backgroundColor: '#69876A', borderWidth: 2, borderColor: '#486549', borderRightWidth: 5, padding: 12, paddingLeft: 18, alignItems: 'center', gap: 10, transform: [{ rotate: '5deg' }] },
  bookSpine: { position: 'absolute', left: 7, top: 0, bottom: 0, width: 2, backgroundColor: '#89A183' },
  bookTitle: { fontFamily: fonts.bold, color: '#FFFAE9', fontSize: 12, lineHeight: 18, textAlign: 'center' },
  bookCount: { fontFamily: fonts.bold, fontSize: 17, color: '#FFF2B7', textAlign: 'center' },
  bookRibbon: { position: 'absolute', bottom: -11, right: 14, width: 12, height: 20, backgroundColor: '#E4B454' },
  mailbox: { alignItems: 'center', padding: 4, minWidth: 100, minHeight: 95 },
  mailboxLabel: { fontFamily: fonts.bold, fontSize: 11, color: '#694D3A', backgroundColor: '#FFF6DE', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  pressed: { opacity: 0.75 },
  speech: { paddingHorizontal: 14, paddingVertical: 13, borderRadius: 16, backgroundColor: '#FFF3D7' },
  speechText: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 20, textAlign: 'center', color: '#604E38' },
  below: { paddingHorizontal: 20, paddingTop: 18, gap: 14 },
  letterCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderWidth: 1, borderColor: '#EBDFC6', borderRadius: radius.lg, backgroundColor: '#FFFCF5' },
  envelope: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#F7E8C6', alignItems: 'center', justifyContent: 'center' },
  envelopeText: { fontSize: 23, color: '#8A6745' },
  letterCopy: { flex: 1 },
  letterTitle: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
  letterSubtitle: { fontFamily: fonts.regular, fontSize: 11, lineHeight: 17, color: colors.muted, marginTop: 4 },
  chevron: { fontSize: 25, color: '#9E8B6C' },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, backgroundColor: colors.butter, borderRadius: radius.md, minHeight: 50 },
  addText: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
});
