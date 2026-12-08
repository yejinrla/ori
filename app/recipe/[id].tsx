import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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

// 사진(300) - 헤더(64) - 시트 겹침(24) 근처에서 헤더 바를 깐다.
const HEADER_SOLID_OFFSET = 212;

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
  const [headerSolid, setHeaderSolid] = useState(false);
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

  return (
    <Screen bare>
      <ScrollView
        contentContainerStyle={styles.detailScroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(event) => {
          const solid = event.nativeEvent.contentOffset.y > HEADER_SOLID_OFFSET;
          if (solid !== headerSolid) setHeaderSolid(solid);
        }}
      >
        <RecipePhoto recipe={recipe} style={styles.detailHero} iconSize={56} />

        <View style={styles.detailSheet}>
          <View style={styles.detailIntro}>
            <Text style={styles.detailTitle} accessibilityRole="header">
              {recipe.title}
            </Text>
            <View style={styles.badgeRow}>
              {recipe.servings ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{recipe.servings}인분</Text>
                </View>
              ) : null}
              {recipe.cookTime ? (
                <View style={styles.badge}>
                  <Icon name="clock" size={14} />
                  <Text style={styles.badgeText}>{recipe.cookTime}</Text>
                </View>
              ) : null}
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{recipe.category}</Text>
              </View>
              {typeof recipe.rating === 'number' ? (
                <View style={styles.badge}>
                  <Icon name="star" size={14} color={colors.star} />
                  <Text style={styles.badgeText}>{recipe.rating.toFixed(1)}</Text>
                </View>
              ) : null}
            </View>
            {recipe.tags.length ? <Text style={styles.tagLine}>{recipe.tags.join('  ')}</Text> : null}
            {recipe.sourceUrl ? (
              <Pressable style={styles.sourceLink} onPress={openSource} accessibilityRole="link">
                <Icon name="play" size={20} />
                <Text style={styles.sourceLinkText}>{sourceLabel[recipe.sourceType]}</Text>
                <Icon name="external" size={18} color={colors.muted} />
              </Pressable>
            ) : null}
          </View>

          {recipe.ingredients.length ? (
            <ChecklistSection
              title="재료"
              hint="눌러서 준비 체크"
              items={recipe.ingredients}
              keyPrefix="ing"
              checked={checked}
              onToggle={toggleChecked}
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
              <Text style={styles.sectionTitle}>조리 순서</Text>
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
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>메모</Text>
              <View style={styles.memoCard}>
                <Text style={styles.memoText}>{recipe.memo}</Text>
              </View>
            </View>
          ) : null}

          <Text style={styles.savedDate}>{recipe.addedAt} 저장</Text>
        </View>
      </ScrollView>

      <View style={[styles.detailHeader, headerSolid && styles.detailHeaderSolid]}>
        <Pressable
          style={[styles.roundButton, headerSolid && styles.flatButton]}
          onPress={goBackOrHome}
          accessibilityRole="button"
          accessibilityLabel="뒤로"
        >
          <Icon name="back" size={20} strokeWidth={2.2} />
        </Pressable>
        <View style={styles.detailActionsSpacer} />
        <Pressable
          style={[styles.roundButton, headerSolid && styles.flatButton]}
          onPress={() => toggleFavorite(recipe.id)}
          accessibilityRole="button"
          accessibilityLabel={recipe.favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
          accessibilityState={{ selected: recipe.favorite }}
        >
          <Icon name="heart" size={20} fill={recipe.favorite ? colors.butter : 'none'} />
        </Pressable>
        <Pressable
          style={[styles.roundButton, headerSolid && styles.flatButton]}
          onPress={() => router.push(`/add/manual?editId=${recipe.id}`)}
          accessibilityRole="button"
          accessibilityLabel="수정"
        >
          <Icon name="edit" size={19} />
        </Pressable>
        <Pressable
          style={[styles.cookedButton, headerSolid && styles.flatButton]}
          onPress={() => setMealSheetOpen(true)}
          accessibilityRole="button"
          accessibilityHint="오늘 식단에 이 레시피를 기록해요"
        >
          <Icon name="check" size={18} strokeWidth={2.4} />
          <Text style={styles.cookedButtonText}>{cookedToday ? '오늘 기록됨' : '해먹었어요'}</Text>
        </Pressable>
      </View>

      {loggedMeal ? (
        <View style={[styles.snackbar, { bottom: insets.bottom + 16 }]} accessibilityLiveRegion="polite">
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
  hint,
  items,
  keyPrefix,
  checked,
  onToggle,
}: {
  title: string;
  hint?: string;
  items: string[];
  keyPrefix: string;
  checked: Record<string, boolean>;
  onToggle: (key: string) => void;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {hint ? <Text style={styles.sectionHint}>{hint}</Text> : null}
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
                {on ? <Icon name="check" size={14} strokeWidth={3} /> : null}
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
          <View>
            <Text style={styles.sheetTitle}>언제 해먹었어요?</Text>
            <Text style={styles.sheetSubtitle}>
              오늘 {now.getMonth() + 1}월 {now.getDate()}일 식단에 기록돼요
            </Text>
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
