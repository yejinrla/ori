import { Image, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { art } from '../theme';

/**
 * 오리 포즈. 그림은 사용자가 준비한 크레용 그림(assets/duck)이다.
 * - default: 평소 / cheer: 첫 레시피를 권할 때 / sad: 검색 결과 없음 / sleepy: 기록 없는 날
 * - letter, letterSurprised: 편지함 (새 편지가 오면 놀란다)
 * - pan, panHappy: 요리할 때, 해먹었어요를 기록할 때
 * 책 읽는 오리(duck-book.png)는 홈 주방 장면 전용이라 KitchenScene이 직접 쓴다.
 */
export type DuckPose = 'default' | 'cheer' | 'sad' | 'sleepy' | 'letter' | 'letterSurprised' | 'pan' | 'panHappy';

/** 모두 같은 배율로 자른 360×360 그림이라, 포즈가 바뀌어도 오리 크기가 같다. */
const DUCK_IMAGES: Record<DuckPose, ImageSourcePropType> = {
  default: require('../../assets/duck/duck-default.png'),
  cheer: require('../../assets/duck/duck-cheer.png'),
  sad: require('../../assets/duck/duck-sad.png'),
  sleepy: require('../../assets/duck/duck-sleepy.png'),
  letter: require('../../assets/duck/duck-letter.png'),
  letterSurprised: require('../../assets/duck/duck-letter-surprised.png'),
  pan: require('../../assets/duck/duck-pan.png'),
  panHappy: require('../../assets/duck/duck-pan-happy.png'),
};

const line = {
  stroke: art.outline,
  strokeWidth: 2.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** 오리 한 마리. size×size 정사각형. */
export function Duck({
  size = 96,
  pose = 'default',
  style,
  label,
}: {
  size?: number;
  pose?: DuckPose;
  style?: StyleProp<ViewStyle>;
  /** 의미 있는 그림이면 설명을 넘기고, 장식이면 비워서 스크린리더가 건너뛰게 한다. */
  label?: string;
}) {
  return (
    <View
      style={style}
      accessible={Boolean(label)}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
    >
      <Image source={DUCK_IMAGES[pose]} style={{ width: size, height: size }} />
    </View>
  );
}

/** 홈 바로가기 카드의 작은 그림: 레시피 북 */
export function BookArt({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Rect x={10} y={8} width={28} height={34} rx={4} fill={art.woodDark} {...line} strokeWidth={2.2} />
      <Rect x={14} y={8} width={24} height={30} rx={3} fill={art.paper} {...line} strokeWidth={2.2} />
      <Circle cx={26} cy={21} r={5} fill={art.lamp} stroke={art.outline} strokeWidth={1.8} />
      <Path d="M20 31 H32" fill="none" stroke={art.clothLine} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M31 38 V45 L34 42.5 L37 45 V38" fill="#E4735C" stroke={art.outline} strokeWidth={1.8} strokeLinejoin="round" />
    </Svg>
  );
}

/** 홈 바로가기 카드의 작은 그림: 편지 */
export function LetterArt({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Rect x={7} y={13} width={34} height={24} rx={4} fill={art.paper} {...line} strokeWidth={2.2} />
      <Path d="M8 15 L24 27 L40 15" fill="none" {...line} strokeWidth={2.2} />
      <Path
        d="M24 33 C20.5 30.5 19 28.8 20.1 27.2 C21 25.9 23 26 24 27.6 C25 26 27 25.9 27.9 27.2 C29 28.8 27.5 30.5 24 33 Z"
        fill="#E4735C"
      />
    </Svg>
  );
}

/** 홈 제목의 첫 글자 '오'가 쓰는 작은 요리사 모자 */
export function ChefHatGlyph({ size = 26 }: { size?: number }) {
  const stroke = { stroke: art.outline, strokeWidth: 26, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <Svg width={size * 1.4} height={size} viewBox="250 90 476 340">
      <Path
        d="M350 352 C298 354 266 320 266 272 C266 222 306 184 352 184 C360 184 368 186 374 190 C392 140 438 112 490 112 C535 112 565 128 580 150 C596 140 616 138 636 138 C680 138 708 172 708 214 C708 260 680 292 645 300 L352 350 Z"
        fill="#FFFFFF"
        {...stroke}
      />
      <Path d="M352 342 C408 299 558 270 640 292 L662 370 C590 358 450 368 356 418 Z" fill={art.lamp} {...stroke} />
    </Svg>
  );
}
