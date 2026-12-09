import { Image, View, type StyleProp, type ViewStyle } from 'react-native';

/*
 * 홈 카드의 주방. 사용자가 준비한 크레용 주방 그림(941×1671, 세로)에서 창문·조명·선반·냉장고·식탁 윗부분이
 * 보이도록 (0, 200)부터 915×930을 잘라 assets/kitchen.jpg로 두었다. 좌표는 이 잘린 그림의 픽셀 좌표다.
 * 원본은 냉장고가 오른쪽 끝에 거의 붙어 있어 카드 테두리에 닿을락 말락 해 보이므로, 오른쪽을 26px 덜어
 * 냉장고가 카드 밖으로 이어지게 했다. 더 자르면 냉장고의 오리 자석과 선반 위 병이 테두리에 걸린다.
 * 배경 선이 오리 선보다 진하면 오리가 묻히므로, 원본의 짙은 선만 캐러멜색 쪽으로 연하게 만들어 저장했다.
 * 오리는 배경에 합치지 않고 따로 얹어서, 나중에 포즈를 바꾸거나 움직이게 할 수 있다.
 */
const SCENE_W = 915;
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
