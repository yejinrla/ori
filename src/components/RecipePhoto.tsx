import { Image, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import type { Recipe } from '../data';
import { fonts, photoTint } from '../theme';
import { Icon } from './Icon';

/**
 * 레시피 사진. 사진이 없으면 카테고리 색 면 위에 그릇 아이콘을 그린다.
 * 크기·모서리는 style로 넘긴다.
 */
export function RecipePhoto({
  recipe,
  style,
  iconSize = 44,
  showLabel = false,
}: {
  recipe: Pick<Recipe, 'photo' | 'category'>;
  style: StyleProp<ViewStyle>;
  iconSize?: number;
  showLabel?: boolean;
}) {
  if (recipe.photo) {
    return (
      <View style={[{ overflow: 'hidden' }, style]}>
        <Image
          source={{ uri: recipe.photo }}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      </View>
    );
  }

  const tint = photoTint(recipe.category);
  return (
    <View
      style={[
        { backgroundColor: tint.bg, alignItems: 'center', justifyContent: 'center', gap: 6 },
        style,
      ]}
    >
      <Icon name="bowl" size={iconSize} color={tint.fg} strokeWidth={1.6} />
      {showLabel ? (
        <Text style={{ fontFamily: fonts.medium, fontSize: 12, color: tint.fg }}>사진 없음</Text>
      ) : null}
    </View>
  );
}
