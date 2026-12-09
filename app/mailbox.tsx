import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Duck } from '../src/components/Duck';
import { Icon } from '../src/components/Icon';
import { Screen } from '../src/components/Screen';
import { formatSavedDate } from '../src/data';
import { kitchenLetters } from '../src/mail';
import { useRecipes } from '../src/store';
import { styles } from '../src/styles';
import { cardShadow, colors, fonts, radius } from '../src/theme';

export default function MailboxScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<string[]>([]);
  const scroll = useRef<ScrollView>(null);
  const { recipes, addRecipe } = useRecipes();
  const selected = kitchenLetters.find((letter) => letter.id === selectedId);
  const attachedRecipe = selected?.kind === 'recipe' ? selected.recipe : undefined;
  const saved = attachedRecipe ? recipes.some((recipe) => recipe.id === attachedRecipe.id) : false;
  const hasUnread = kitchenLetters.some((letter) => !readIds.includes(letter.id));

  return (
    <Screen back title="오리의 편지함">
      <ScrollView ref={scroll} contentContainerStyle={mail.content} showsVerticalScrollIndicator={false}>
        {selected ? (
          <>
            <Pressable accessibilityRole="button" onPress={() => {
              setSelectedId(null);
              scroll.current?.scrollTo({ y: 0, animated: false });
            }} style={mail.backToLetters}>
              <Icon name="back" size={16} color={colors.muted} /><Text style={mail.backText}>편지 목록</Text>
            </Pressable>
            <View style={mail.paper}>
              <Text style={mail.kind}>{selected.kind === 'recipe' ? '이웃 오리의 레시피' : '오리의 요리 노트'}</Text>
              <Text style={mail.title} accessibilityRole="header">{selected.title}</Text>
              <Text style={mail.sender}>{selected.sender}가 보냈어요</Text>
              <View style={mail.rule} />
              <Text style={mail.body}>{selected.body}</Text>
              {attachedRecipe ? (
                <View style={mail.recipe}>
                  <Text style={mail.recipeTitle}>{attachedRecipe.title}</Text>
                  <Text style={mail.metadata}>{attachedRecipe.servings}인분 · {attachedRecipe.cookTime}</Text>
                  <Text style={mail.sectionTitle}>재료</Text>
                  <Text style={mail.body}>{attachedRecipe.ingredients.join(' · ')}</Text>
                  <Text style={mail.sectionTitle}>양념</Text>
                  <Text style={mail.body}>{attachedRecipe.seasonings.join(' · ')}</Text>
                  <Text style={mail.sectionTitle}>조리 순서</Text>
                  {attachedRecipe.steps.map((step, index) => (
                    <View key={index} style={mail.step}>
                      <Text style={mail.stepNumber}>{index + 1}</Text><Text style={[mail.body, mail.stepText]}>{step}</Text>
                    </View>
                  ))}
                </View>
              ) : null}
              <Text style={mail.signature}>따뜻한 한 끼를 응원하며,{ '\n' }{selected.sender} 드림</Text>
            </View>
            {attachedRecipe ? (
              <>
                {saved ? <Text style={mail.saved} accessibilityLiveRegion="polite">내 레시피 북에 담았어요!</Text> : null}
                <Pressable
                  style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
                  accessibilityRole="button"
                  onPress={() => {
                    if (saved) {
                      router.push(`/recipe/${attachedRecipe.id}`);
                    } else {
                      addRecipe({ ...attachedRecipe, addedAt: formatSavedDate(new Date()) });
                    }
                  }}
                >
                  <Text style={styles.primaryButtonText}>{saved ? '담은 레시피 보기' : '내 레시피 북에 담기'}</Text>
                </Pressable>
              </>
            ) : null}
          </>
        ) : (
          <>
            <View style={mail.intro}>
              <Duck size={110} holding="letter" mood={hasUnread ? 'surprised' : 'default'} />
              <Text style={mail.title}>당신을 위한 작은 편지</Text>
              <Text style={mail.description}>주방에서 준비한 요리 팁과{ '\n' }이웃 오리의 첫 레시피를 읽어보세요.</Text>
            </View>
            <Text style={mail.listLabel}>도착한 편지 · {kitchenLetters.length}통</Text>
            {kitchenLetters.map((letter) => (
              <Pressable
                key={letter.id}
                style={mail.letter}
                accessibilityRole="button"
                accessibilityLabel={`${readIds.includes(letter.id) ? '읽은 편지' : '새 편지'}. ${letter.sender}, ${letter.title}`}
                onPress={() => {
                  setSelectedId(letter.id);
                  scroll.current?.scrollTo({ y: 0, animated: false });
                  setReadIds((current) => current.includes(letter.id) ? current : [...current, letter.id]);
                }}
              >
                <View style={mail.letterTop}>
                  <Text style={mail.kind}>{letter.kind === 'recipe' ? '레시피 편지' : '요리 팁'}</Text>
                  {!readIds.includes(letter.id) ? <View style={mail.newDot} /> : null}
                </View>
                <Text style={mail.letterTitle}>{letter.title}</Text>
                <Text style={mail.sender}>{letter.sender}로부터</Text>
              </Pressable>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const mail = StyleSheet.create({
  content: { padding: 20, paddingBottom: 50, gap: 14 },
  intro: { alignItems: 'center', paddingTop: 12, paddingBottom: 20, gap: 10 },
  title: { fontFamily: fonts.bold, fontSize: 23, lineHeight: 32, color: colors.ink },
  description: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 23, color: colors.muted, textAlign: 'center' },
  listLabel: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted, marginTop: 8 },
  letter: { padding: 20, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card, gap: 10, ...cardShadow },
  letterTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kind: { alignSelf: 'flex-start', fontFamily: fonts.bold, fontSize: 12, color: colors.primaryDeep, backgroundColor: colors.honeySoft, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4, overflow: 'hidden' },
  newDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.honey },
  letterTitle: { fontFamily: fonts.bold, fontSize: 17, lineHeight: 25, color: colors.ink },
  sender: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  backToLetters: { flexDirection: 'row', gap: 6, alignItems: 'center', minHeight: 44, alignSelf: 'flex-start' },
  backText: { fontFamily: fonts.medium, fontSize: 13, color: colors.muted },
  paper: { padding: 22, gap: 14, borderRadius: radius.xl, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, ...cardShadow },
  rule: { height: 1, backgroundColor: colors.line, marginVertical: 4 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 26, color: colors.ink },
  signature: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 23, color: colors.primaryDeep, textAlign: 'right', marginTop: 15 },
  recipe: { gap: 10, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 20, marginTop: 8 },
  recipeTitle: { fontFamily: fonts.bold, fontSize: 19, lineHeight: 28, color: colors.ink },
  metadata: { fontFamily: fonts.medium, fontSize: 13, color: colors.muted },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink, marginTop: 12 },
  step: { flexDirection: 'row', gap: 10 },
  stepNumber: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 26, color: colors.primaryDeep },
  stepText: { flex: 1 },
  saved: { fontFamily: fonts.medium, fontSize: 14, textAlign: 'center', color: colors.green },
});
