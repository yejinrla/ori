import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Duck } from '../../src/components/Duck';
import { Icon } from '../../src/components/Icon';
import { RecipePhoto } from '../../src/components/RecipePhoto';
import { Screen } from '../../src/components/Screen';
import { goBackOrHome } from '../../src/components/TopBar';
import {
  mealForHour,
  mealSlots,
  splitIngredientText,
  todayIso,
  type MealKey,
  type Recipe,
} from '../../src/data';
import { useRecipes } from '../../src/store';
import { styles } from '../../src/styles';
import { colors } from '../../src/theme';

// 하단 고정 버튼 영역(위 여백 12 + 버튼 54 + 아래 여백 12)
const FOOTER_HEIGHT = 78;

const sourceLabel: Record<Recipe['sourceType'], string> = {
  youtube: 'YouTube에서 원본 보기',
  instagram: 'Instagram에서 원본 보기',
  blog: '블로그에서 원본 보기',
  manual: '원본 링크 열기',
};

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getRecipe, toggleFavorite, cookingLog, logCooking } = useRecipes();
  const insets = useSafeAreaInsets();
  const recipe = getRecipe(id);

  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [mealSheetOpen, setMealSheetOpen] = useState(false);
  const [loggedMeal, setLoggedMeal] = useState<MealKey | null>(null);
  const snackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (snackTimer.current) clearTimeout(snackTimer.current);
    },
    [],
  );

  if (!recipe) {
    return (
      <Screen back title="레시피">
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>레시피를 찾을 수 없어요</Text>
          <Text style={styles.emptyText}>삭제되었거나 주소가 잘못되었어요.</Text>
        </View>
      </Screen>
    );
  }

  const today = todayIso();
  const todayLog = cookingLog[today];
  const cookedToday = todayLog
    ? mealSlots.some((meal) => todayLog[meal.key].includes(recipe.id))
    : false;

  const recordMeal = (meal: MealKey) => {
    logCooking(today, meal, recipe.id);
    setMealSheetOpen(false);
    setLoggedMeal(meal);
    if (snackTimer.current) clearTimeout(snackTimer.current);
    snackTimer.current = setTimeout(() => setLoggedMeal(null), 4000);
  };

  const toggleChecked = (key: string) =>
    setChecked((current) => ({ ...current, [key]: !current[key] }));

  const openSource = () => {
    if (recipe.sourceUrl) {
      Linking.openURL(recipe.sourceUrl).catch(() => undefined);
    }
  };

  const footerBottom = Math.max(insets.bottom, 12);

  return (
    <Screen bare>
      <View style={styles.detailHeader}>
        <Pressable
          style={styles.iconButton}
          onPress={goBackOrHome}
          accessibilityRole="button"
          accessibilityLabel="뒤로"
        >
          <Icon name="back" size={22} strokeWidth={2.2} />
        </Pressable>
        <View style={styles.detailActionsSpacer} />
        <Pressable
          style={styles.iconButton}
          onPress={() => toggleFavorite(recipe.id)}
          accessibilityRole="button"
          accessibilityLabel={recipe.favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
          accessibilityState={{ selected: recipe.favorite }}
        >
          <Icon
            name="heart"
            size={22}
            color={recipe.favorite ? colors.primary : colors.ink}
            fill={recipe.favorite ? colors.honey : 'none'}
          />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => router.push(`/add/manual?editId=${recipe.id}`)}
          accessibilityRole="button"
          accessibilityLabel="수정"
        >
          <Icon name="edit" size={21} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[styles.detailScroll, { paddingBottom: FOOTER_HEIGHT + footerBottom + 28 }]}
        showsVerticalScrollIndicator={false}
      >
        <RecipePhoto recipe={recipe} style={styles.detailHero} iconSize={56} />

        <View style={styles.detailIntro}>
          <Text style={styles.detailTitle} accessibilityRole="header">
            {recipe.title}
          </Text>
          <View style={styles.metaRow}>
            {recipe.cookTime ? (
              <View style={styles.metaItem}>
                <Icon name="clock" size={17} />
                <Text style={styles.detailMetaText}>{recipe.cookTime}</Text>
              </View>
            ) : null}
            <View style={styles.metaItem}>
              <Icon name="tag" size={17} />
              <Text style={styles.detailMetaText}>{recipe.category}</Text>
            </View>
            {recipe.servings ? (
              <View style={styles.metaItem}>
                <Icon name="utensils" size={17} />
                <Text style={styles.detailMetaText}>{recipe.servings}인분</Text>
              </View>
            ) : null}
            {typeof recipe.rating === 'number' ? (
              <View style={styles.metaItem}>
                <Icon name="star" size={17} color={colors.star} />
                <Text style={styles.detailMetaText}>{recipe.rating.toFixed(1)}</Text>
              </View>
            ) : null}
          </View>
          {recipe.tags.length ? <Text style={styles.tagLine}>{recipe.tags.join('  ')}</Text> : null}
          {recipe.sourceUrl ? (
            <Pressable style={styles.sourceLink} onPress={openSource} accessibilityRole="link">
              <Icon name="play" size={20} color={colors.primary} />
              <Text style={styles.sourceLinkText}>{sourceLabel[recipe.sourceType]}</Text>
              <Icon name="external" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>

        {recipe.ingredients.length ? (
          <ChecklistSection
            title="재료"
            note={recipe.servings ? `(${recipe.servings}인분)` : undefined}
            hint="눌러서 준비 체크"
            items={recipe.ingredients}
            keyPrefix="ing"
            checked={checked}
            onToggle={toggleChecked}
            withDuck
          />
        ) : null}

        {recipe.seasonings.length ? (
          <ChecklistSection
            title="양념"
            items={recipe.seasonings}
            keyPrefix="sea"
            checked={checked}
            onToggle={toggleChecked}
          />
        ) : null}

        {recipe.steps.length ? (
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionHeaderText}>
                <Text style={styles.sectionTitle}>조리 순서</Text>
              </View>
            </View>
            <View style={styles.stepList}>
              {recipe.steps.map((step, index) => (
                <View key={`step-${index}`} style={styles.stepRow}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {recipe.memo ? (
          <View style={styles.tipCard}>
            <Duck size={70} />
            <View style={styles.tipBody}>
              <View style={styles.tipTitleRow}>
                <Icon name="bulb" size={17} color={colors.primaryDeep} fill={colors.honey} />
                <Text style={styles.tipTitle}>메모</Text>
              </View>
              <Text style={styles.memoText}>{recipe.memo}</Text>
            </View>
          </View>
        ) : null}

        <Text style={styles.savedDate}>{recipe.addedAt} 저장</Text>
      </ScrollView>

      <View style={[styles.detailFooter, { paddingBottom: footerBottom }]}>
        <Pressable
          style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
          onPress={() => setMealSheetOpen(true)}
          accessibilityRole="button"
          accessibilityHint="오늘 식단에 이 레시피를 기록해요"
        >
          <Icon name="check" size={20} color={colors.onPrimary} strokeWidth={2.6} />
          <Text style={styles.primaryButtonText}>{cookedToday ? '오늘 기록됨' : '해먹었어요'}</Text>
        </Pressable>
      </View>

      {loggedMeal ? (
        <View
          style={[styles.snackbar, { bottom: FOOTER_HEIGHT + footerBottom + 8 }]}
          accessibilityLiveRegion="polite"
        >
          <Text style={styles.snackbarText}>
            오늘 {mealSlots.find((meal) => meal.key === loggedMeal)?.label} 식단에 기록했어요
          </Text>
          <Pressable
            hitSlop={8}
            onPress={() => {
              setLoggedMeal(null);
              router.navigate('/calendar');
            }}
            accessibilityRole="link"
          >
            <Text style={styles.snackbarAction}>캘린더 보기</Text>
          </Pressable>
        </View>
      ) : null}

      <MealSheet
        visible={mealSheetOpen}
        bottomInset={insets.bottom}
        onPick={recordMeal}
        onClose={() => setMealSheetOpen(false)}
      />
    </Screen>
  );
}

function ChecklistSection({
  title,
  note,
  hint,
  items,
  keyPrefix,
  checked,
  onToggle,
  withDuck = false,
}: {
  title: string;
  /** 제목 옆 작은 글씨 (예: "(2인분)") */
  note?: string;
  hint?: string;
  items: string[];
  keyPrefix: string;
  checked: Record<string, boolean>;
  onToggle: (key: string) => void;
  /** 머리줄 오른쪽에 프라이팬을 든 오리 */
  withDuck?: boolean;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeaderRow}>
        <View style={styles.sectionHeaderText}>
          <Text style={styles.sectionTitle}>
            {title}
            {note ? <Text style={styles.sectionTitleNote}> {note}</Text> : null}
          </Text>
          {hint ? <Text style={styles.sectionHint}>{hint}</Text> : null}
        </View>
        {withDuck ? <Duck size={76} holding="pan" /> : null}
      </View>
      <View>
        {items.map((item, index) => {
          const key = `${keyPrefix}-${index}`;
          const on = Boolean(checked[key]);
          const parsed = splitIngredientText(item);
          return (
            <Pressable
              key={key}
              style={styles.checkRow}
              onPress={() => onToggle(key)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              accessibilityLabel={item}
            >
              <View style={[styles.checkBox, on && styles.checkBoxOn]}>
                {on ? <Icon name="check" size={14} color={colors.onPrimary} strokeWidth={3} /> : null}
              </View>
              <Text style={[styles.checkName, on && styles.checkNameDone]}>{parsed.name}</Text>
              {parsed.amount ? <Text style={styles.checkAmount}>{parsed.amount}</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function MealSheet({
  visible,
  bottomInset,
  onPick,
  onClose,
}: {
  visible: boolean;
  bottomInset: number;
  onPick: (meal: MealKey) => void;
  onClose: () => void;
}) {
  const now = new Date();
  const suggested = mealForHour(now.getHours());

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.sheetBackdrop} onPress={onClose} accessibilityLabel="닫기">
        <Pressable style={[styles.sheet, { paddingBottom: bottomInset + 12 }]} onPress={() => undefined}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHeading}>
            <View>
              <Text style={styles.sheetTitle}>언제 해먹었어요?</Text>
              <Text style={styles.sheetSubtitle}>
                오늘 {now.getMonth() + 1}월 {now.getDate()}일 식단에 기록돼요
              </Text>
            </View>
            <Duck size={64} holding="pan" mood="happy" />
          </View>
          <View style={styles.mealOptions}>
            {mealSlots.map((meal) => {
              const isSuggested = meal.key === suggested;
              return (
                <Pressable
                  key={meal.key}
                  style={[styles.mealOption, isSuggested && styles.mealOptionSuggested]}
                  onPress={() => onPick(meal.key)}
                  accessibilityRole="button"
                >
                  <Text style={styles.mealOptionText}>{meal.label}</Text>
                  {isSuggested ? <Text style={styles.mealOptionHint}>지금</Text> : null}
                </Pressable>
              );
            })}
          </View>
          <Pressable style={styles.sheetCancel} onPress={onClose} accessibilityRole="button">
            <Text style={styles.sheetCancelText}>취소</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
