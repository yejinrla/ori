import { Pressable, Text, View } from 'react-native';

import type { Recipe } from '../data';
import { styles } from '../styles';
import { colors } from '../theme';
import { Icon } from './Icon';
import { RecipePhoto } from './RecipePhoto';

export function RecipeListCard({
  recipe,
  onPress,
  onFavorite,
}: {
  recipe: Recipe;
  onPress: () => void;
  onFavorite: () => void;
}) {
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        style={styles.cardPressable}
        accessibilityRole="link"
        accessibilityLabel={recipe.title}
      >
        <RecipePhoto recipe={recipe} style={styles.cardPhoto} />
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {recipe.title}
          </Text>
          <View style={styles.metaRow}>
            {recipe.cookTime ? (
              <View style={styles.metaItem}>
                <Icon name="clock" size={14} color={colors.muted} />
                <Text style={styles.metaText}>{recipe.cookTime}</Text>
              </View>
            ) : null}
            <View style={styles.metaItem}>
              <Icon name="tag" size={14} color={colors.muted} />
              <Text style={styles.metaText}>{recipe.category}</Text>
            </View>
            {recipe.servings ? (
              <View style={styles.metaItem}>
                <Icon name="utensils" size={14} color={colors.muted} />
                <Text style={styles.metaText}>{recipe.servings}인분</Text>
              </View>
            ) : null}
            {typeof recipe.rating === 'number' ? (
              <View style={styles.metaItem}>
                <Icon name="star" size={14} color={colors.star} />
                <Text style={styles.metaText}>{recipe.rating.toFixed(1)}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Pressable>
      <Pressable
        onPress={onFavorite}
        style={styles.cardHeart}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel={recipe.favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        accessibilityState={{ selected: recipe.favorite }}
      >
        <Icon
          name="heart"
          size={20}
          color={recipe.favorite ? colors.primary : colors.ink}
          fill={recipe.favorite ? colors.honey : 'none'}
        />
      </Pressable>
    </View>
  );
}
