import { Image, View, type StyleProp, type ViewStyle } from 'react-native';

/*
 * 홈 카드의 주방. 사용자가 준비한 크레용 주방 그림(941×1672, 세로)에서 창문·조명·선반·냉장고·식탁 윗부분이
 * 보이도록 (0, 200)부터 941×930을 잘라 assets/kitchen.jpg로 두었다. 좌표는 이 잘린 그림의 픽셀 좌표다.
 * 오리는 배경에 합치지 않고 따로 얹어서, 나중에 포즈를 바꾸거나 움직이게 할 수 있다.
 */
const SCENE_W = 941;
const SCENE_H = 930;

/** 책 읽는 오리(assets/duck/duck-book.png)를 놓는 자리. 식탁 가운데에서 왼팔 아랫면이 식탁 윗면 뒤쪽에 닿는다. */
const DUCK_BOOK = { x: 261, y: 376, width: 438, height: 450 };

const pctX = (n: number) => `${(n / SCENE_W) * 100}%` as const;
const pctY = (n: number) => `${(n / SCENE_H) * 100}%` as const;

/** 요리사 오리가 주방 식탁에서 레시피 북을 읽는 장면. 홈 카드 폭에 맞춰 늘어난다. */
export function KitchenScene({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View
      style={[{ width: '100%', aspectRatio: SCENE_W / SCENE_H }, style]}
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={require('../../assets/kitchen.jpg')}
        style={{ position: 'absolute', width: '100%', height: '100%' }}
      />
      <Image
        source={require('../../assets/duck/duck-book.png')}
        style={{
          position: 'absolute',
          left: pctX(DUCK_BOOK.x),
          top: pctY(DUCK_BOOK.y),
          width: pctX(DUCK_BOOK.width),
          height: pctY(DUCK_BOOK.height),
        }}
      />
    </View>
  );
}
