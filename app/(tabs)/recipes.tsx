import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { useTabBarBottomPadding } from '../../src/components/CustomTabBar';
import { Duck } from '../../src/components/Duck';
import { Icon } from '../../src/components/Icon';
import { RecipeListCard } from '../../src/components/RecipeListCard';
import { Screen } from '../../src/components/Screen';
import { baseCategories } from '../../src/data';
import { useRecipes } from '../../src/store';
import { styles } from '../../src/styles';
import { colors, TAB_BAR_CONTENT_HEIGHT } from '../../src/theme';

const ALL = '전체';

export default function RecipesScreen() {
  const { recipes, toggleFavorite } = useRecipes();
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');
  const tabBarBottom = useTabBarBottomPadding();
  const { q } = useLocalSearchParams<{ q?: string }>();

  // 홈 검색창에서 넘어온 검색어
  useEffect(() => {
    if (typeof q === 'string') setQuery(q);
  }, [q]);

  // 기본 카테고리 + 레시피에만 있는 카테고리(예: 다이어트)를 뒤에 덧붙인다.
  const categories = useMemo(() => {
    const extra = recipes
      .map((recipe) => recipe.category)
      .filter((value, index, list) => !baseCategories.includes(value) && list.indexOf(value) === index);
    return [...baseCategories, ...extra];
  }, [recipes]);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleRecipes = recipes.filter((recipe) => {
    if (favoriteOnly && !recipe.favorite) return false;
    if (category !== ALL && recipe.category !== category) return false;
    if (!normalizedQuery) return true;

    return [recipe.title, recipe.category, ...recipe.ingredients, ...recipe.seasonings, ...recipe.tags]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const isFiltered = favoriteOnly || category !== ALL || normalizedQuery.length > 0;

  return (
    <Screen title="레시피북" titleAccessory={`${recipes.length}개`}>
      <View style={styles.listControls}>
        <View style={styles.searchField}>
          <Icon name="search" size={20} color={colors.muted} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="재료나 음식 이름으로 검색"
            placeholderTextColor={colors.placeholder}
            returnKeyType="search"
            accessibilityLabel="레시피 검색"
          />
          {query.length > 0 ? (
            <Pressable
              onPress={() => setQuery('')}
              style={styles.searchClear}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="검색어 지우기"
            >
              <Icon name="close" size={16} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipScroll}
          contentContainerStyle={styles.chipRow}
        >
          <FilterChip
            label={ALL}
            active={!favoriteOnly && category === ALL}
            onPress={() => {
              setFavoriteOnly(false);
              setCategory(ALL);
            }}
          />
          <FilterChip
            label="즐겨찾기"
            icon="heart"
            active={favoriteOnly}
            onPress={() => setFavoriteOnly((current) => !current)}
          />
          {categories.map((item) => (
            <FilterChip
              key={item}
              label={item}
              active={category === item}
              onPress={() => setCategory((current) => (current === item ? ALL : item))}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.recipeList}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {visibleRecipes.length === 0 ? (
          <View style={styles.emptyState}>
            <Duck size={96} pose={isFiltered ? 'sad' : 'cheer'} style={styles.emptyDuck} />
            <Text style={styles.emptyTitle}>
              {isFiltered ? '조건에 맞는 레시피가 없어요' : '아직 저장한 레시피가 없어요'}
            </Text>
            <Text style={styles.emptyText}>
              {isFiltered
                ? '다른 검색어나 필터로 찾아보세요.'
                : '오른쪽 아래 + 버튼으로 첫 레시피를 추가해보세요.'}
            </Text>
          </View>
        ) : (
          visibleRecipes.map((recipe) => (
            <RecipeListCard
              key={recipe.id}
              recipe={recipe}
              onPress={() => router.push(`/recipe/${recipe.id}`)}
              onFavorite={() => toggleFavorite(recipe.id)}
            />
          ))
        )}
      </ScrollView>

      <Pressable
        style={[styles.fab, { bottom: TAB_BAR_CONTENT_HEIGHT + tabBarBottom + 16 }]}
        onPress={() => router.push('/add/manual')}
        accessibilityRole="button"
        accessibilityLabel="레시피 추가"
      >
        <Icon name="plus" size={26} color={colors.onPrimary} strokeWidth={2.4} />
      </Pressable>
    </Screen>
  );
}

function FilterChip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon?: 'heart';
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      {icon ? (
        <Icon
          name={icon}
          size={15}
          color={active ? colors.onPrimary : colors.ink}
          fill={active ? colors.onPrimary : 'none'}
        />
      ) : null}
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}
