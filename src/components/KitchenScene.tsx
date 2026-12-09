import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { art } from '../theme';
import { DuckFigure } from './Duck';

/*
 * 홈 카드의 주방. Gemini로 만든 오리 없는 주방 그림(1152×864)을 따라 그렸고, 좌표는 그 그림의 픽셀 좌표다.
 * 오리는 조리대 뒤에 서서 레시피 북을 읽는다. 벽·창문·선반·냉장고 → 오리 → 조리대 순서로 그려서
 * 조리대가 오리 아랫몸을 가린다.
 * 원본과 다른 점: 조명을 오리 모자에 닿지 않게 60 올렸고, 냉장고의 반짝이(Gemini 워터마크로 보임)는 뺐다.
 */
const SCENE_W = 1152;
const SCENE_H = 864;

/** 120 격자의 오리를 장면에 놓는 위치와 배율. 조리대 윗면(y=577) 아래는 가려진다. */
const DUCK_PLACE = 'translate(308 169) scale(3.73)';

const outline = { stroke: art.outline, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
/** 큰 물건의 선과 작은 소품의 선. 오리 선보다 조금 가늘어서 오리가 앞으로 나와 보인다. */
const bold = { ...outline, strokeWidth: 7 };
const thin = { ...outline, strokeWidth: 5.5 };

const round1 = (n: number) => Math.round(n * 10) / 10;

/** 밑동(bx, by)에서 끝(tx, ty)으로 뻗는 뾰족한 잎. w는 잎의 반폭. */
function leafPath([bx, by, tx, ty, w]: LeafSpec) {
  const len = Math.hypot(tx - bx, ty - by) || 1;
  // 2차 베지어는 조절점 거리의 절반만큼 부푼다
  const nx = (-(ty - by) / len) * w * 2;
  const ny = ((tx - bx) / len) * w * 2;
  const mx = (bx + tx) / 2;
  const my = (by + ty) / 2;
  return `M${bx} ${by} Q${round1(mx + nx)} ${round1(my + ny)} ${tx} ${ty} Q${round1(mx - nx)} ${round1(my - ny)} ${bx} ${by} Z`;
}

type LeafSpec = [bx: number, by: number, tx: number, ty: number, w: number];

/** 화분 하나: 줄기 → 잎 → 몸통 → 테두리 순서로 그려서 테두리가 잎 밑동을 덮는다. */
type PlantSpec = { stem?: string; leaves: LeafSpec[]; body: string; rim: [x: number, y: number, w: number, h: number] };

const SILL_PLANTS: PlantSpec[] = [
  {
    stem: 'M149 470 V430',
    leaves: [
      [148, 458, 124, 446, 8],
      [150, 462, 172, 451, 7.5],
      [148, 446, 133, 424, 7],
      [150, 449, 166, 432, 7],
    ],
    body: 'M130 479 H168 L165 512 H133 Z',
    rim: [125, 466, 48, 14],
  },
  {
    leaves: [
      [232, 476, 214, 448, 5.5],
      [234, 476, 225, 438, 5.5],
      [236, 476, 237, 432, 5.5],
      [238, 476, 249, 438, 5.5],
      [240, 476, 259, 450, 5.5],
    ],
    body: 'M216 484 H258 L254 512 H220 Z',
    rim: [211, 471, 51, 14],
  },
];

const COUNTER_PLANTS: PlantSpec[] = [
  {
    stem: 'M23 536 C23 510 24 482 27 452',
    leaves: [
      [26, 462, 40, 437, 8],
      [22, 476, -2, 456, 9],
      [24, 484, 52, 468, 8],
      [21, 500, -4, 484, 8],
      [23, 513, 48, 496, 8],
    ],
    body: 'M-4 546 H44 L40 589 H0 Z',
    rim: [-8, 530, 56, 17],
  },
  {
    leaves: [
      [78, 552, 57, 521, 10],
      [79, 552, 64, 500, 9],
      [80, 552, 80, 492, 9],
      [81, 552, 97, 500, 9],
      [82, 552, 104, 522, 10],
    ],
    body: 'M60 560 H101 L97 589 H64 Z',
    rim: [55, 546, 51, 14],
  },
];

const CABINET_KNOBS = [
  [87, 664],
  [134, 664],
  [340, 657],
  [340, 715],
  [340, 772],
  [552, 664],
  [600, 664],
  [828, 656],
  [808, 712],
  [848, 712],
] as const;

/** 요리사 오리가 조리대 뒤에서 레시피 북을 읽는 주방. 홈 카드 폭에 맞춰 4:3으로 늘어난다. */
export function KitchenScene({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View
      style={[{ width: '100%', aspectRatio: SCENE_W / SCENE_H }, style]}
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width="100%" height="100%" viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}>
        <Rect x={0} y={0} width={SCENE_W} height={SCENE_H} fill={art.wall} />
        <Rect x={0} y={826} width={SCENE_W} height={SCENE_H - 826} fill={art.floor} />

        <KitchenWindow />
        <PendantLamp />
        <Shelves />
        <Fridge />

        <G transform={DUCK_PLACE}>
          <DuckFigure holding="book" lineWidth={18} />
        </G>

        <Counter />
        {COUNTER_PLANTS.map((plant, i) => (
          <Plant key={i} {...plant} />
        ))}
      </Svg>
    </View>
  );
}

function Plant({ stem, leaves, body, rim }: PlantSpec) {
  return (
    <G>
      {stem ? <Path d={stem} fill="none" {...thin} /> : null}
      {leaves.map((leaf, i) => (
        <Path key={i} d={leafPath(leaf)} fill={art.leaf} {...thin} />
      ))}
      <Path d={body} fill={art.pot} {...thin} />
      <Rect x={rim[0]} y={rim[1]} width={rim[2]} height={rim[3]} rx={4} fill={art.pot} {...thin} />
    </G>
  );
}

/** 왼쪽 커튼. 오른쪽 커튼은 창문 가운데(x=192.5)를 기준으로 뒤집어 쓴다. */
function Curtain() {
  return (
    <G>
      <Path
        d="M68 284 C78 278 90 288 102 281 C114 276 128 287 140 281 C140 332 126 374 106 404 L68 404 Z"
        fill={art.frame}
        {...thin}
      />
      <Path
        d="M68 418 L104 419 C102 452 106 488 116 518 C106 524 96 514 86 520 C78 524 72 518 68 520 Z"
        fill={art.frame}
        {...thin}
      />
      <Path d="M64 401 C80 398 96 404 110 401 L108 420 C94 423 80 418 64 421 Z" fill={art.frame} {...thin} />
      <Path
        d="M117 312 C115 345 110 370 100 394 M88 350 C88 370 87 385 85 396 M86 434 C88 462 90 486 94 508"
        fill="none"
        stroke={art.wallShadow}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </G>
  );
}

function KitchenWindow() {
  return (
    <G>
      <Rect x={112} y={533} width={222} height={16} rx={6} fill={art.wallShadow} />
      <Path d="M65 512 V285 A127.5 127.5 0 0 1 320 285 V512 Z" fill={art.frame} {...bold} />
      <Path d="M87 512 V285 A105.5 105.5 0 0 1 298 285 V512 Z" fill={art.sky} {...bold} />
      {/* 창살 */}
      <Path d="M184 180 V397 H87 V412 H184 V512 H201 V412 H298 V397 H201 V180 Z" fill={art.frame} {...thin} />
      <Rect x={96} y={511} width={236} height={25} rx={5} fill={art.frame} {...bold} />
      {SILL_PLANTS.map((plant, i) => (
        <Plant key={i} {...plant} />
      ))}
      {/* 커튼 봉과 커튼 */}
      <Rect x={57} y={291} width={269} height={13} rx={6.5} fill={art.wood} {...thin} />
      <Circle cx={57} cy={297.5} r={9} fill={art.wood} {...thin} />
      <Circle cx={326} cy={297.5} r={9} fill={art.wood} {...thin} />
      <Curtain />
      <G transform="translate(385 0) scale(-1 1)">
        <Curtain />
      </G>
    </G>
  );
}

function PendantLamp() {
  return (
    <G>
      <Path d="M416 -10 V62" fill="none" {...bold} />
      <Path d="M397 86 L401 68 C402 62 405 60 411 60 H421 C427 60 430 62 431 68 L435 86 Z" fill={art.lamp} {...thin} />
      <Path d="M354 147 C354 112 381 87 416.5 87 C452 87 479 112 479 147 Z" fill={art.lamp} {...bold} />
      <Ellipse cx={416.5} cy={147} rx={62.5} ry={11} fill={art.lamp} {...bold} />
      {/* 전구: 갓 입구 아래로 반만 보인다 */}
      <Path d="M402 147 A14.5 14.5 0 0 0 431 147" fill={art.frame} {...thin} />
    </G>
  );
}

function Shelves() {
  return (
    <G>
      {/* 위 칸: 흰 병, 꿀단지, 테라코타 통 */}
      <Rect x={770} y={366} width={156} height={15} fill={art.wallShadow} />
      <Path d="M753 366 H772 L768 397 C767 402 758 402 757 397 Z" fill={art.woodEdge} {...thin} />
      <Path d="M917 366 H936 L932 397 C931 402 922 402 921 397 Z" fill={art.woodEdge} {...thin} />
      <Rect x={758} y={293} width={50} height={58} rx={11} fill={art.frame} {...thin} />
      <Rect x={763} y={282} width={41} height={14} rx={4} fill={art.wood} {...thin} />
      <Rect x={818} y={319} width={44} height={32} rx={9} fill={art.lamp} {...thin} />
      <Rect x={823} y={306} width={34} height={13} rx={4} fill={art.lamp} {...thin} />
      <Rect x={874} y={298} width={56} height={53} rx={8} fill={art.pot} {...thin} />
      <Circle cx={902} cy={281} r={7} fill={art.pot} {...thin} />
      <Rect x={870} y={287} width={64} height={13} rx={5} fill={art.pot} {...thin} />
      <Rect x={738} y={350} width={212} height={18} rx={5} fill={art.wood} {...bold} />

      {/* 아래 칸: 꿀 병, 작은 흰 병, 테라코타 단지 */}
      <Rect x={770} y={458} width={163} height={15} fill={art.wallShadow} />
      <Path d="M756 458 H773 L769 489 C768 494 760 494 759 489 Z" fill={art.woodEdge} {...thin} />
      <Path d="M898 458 H915 L911 489 C910 494 902 494 901 489 Z" fill={art.woodEdge} {...thin} />
      <Rect x={780} y={400} width={38} height={44} rx={9} fill={art.frame} {...thin} />
      <Path d="M783 414 H815 V433 C815 438 811 441 806 441 H792 C787 441 783 438 783 433 Z" fill={art.lamp} />
      <Rect x={783} y={389} width={32} height={12} rx={4} fill={art.wood} {...thin} />
      <Rect x={827} y={407} width={32} height={37} rx={8} fill={art.frame} {...thin} />
      <Rect x={830} y={398} width={26} height={10} rx={3.5} fill={art.wood} {...thin} />
      <Rect x={870} y={413} width={38} height={31} rx={8} fill={art.pot} {...thin} />
      <Rect x={867} y={404} width={44} height={11} rx={4} fill={art.pot} {...thin} />
      <Rect x={738} y={443} width={210} height={17} rx={5} fill={art.wood} {...bold} />

      {/* 고리에 건 뒤집개와 국자 */}
      <Path d="M796 460 V472 M835 460 V472 M870 460 V474 C870 482 861 484 859 477" fill="none" {...thin} />
      <Rect x={792} y={498} width={8} height={30} fill={art.metal} {...thin} />
      <Rect x={782} y={525} width={28} height={32} rx={5} fill={art.metal} {...thin} />
      <Path d="M790 533 V549 M796 533 V549 M802 533 V549" fill="none" {...outline} strokeWidth={4} />
      <Rect x={789} y={470} width={14} height={32} rx={7} fill={art.lamp} {...thin} />
      <Rect x={831} y={500} width={8} height={36} fill={art.metal} {...thin} />
      <Path d="M817 535 H853 A18 18 0 0 1 817 535 Z" fill={art.metal} {...thin} />
      <Rect x={829} y={470} width={12} height={34} rx={6} fill={art.pot} {...thin} />
    </G>
  );
}

function Fridge() {
  return (
    <G>
      <Rect x={960} y={812} width={26} height={24} rx={5} fill={art.fridgeSide} {...thin} />
      <Rect x={1093} y={812} width={26} height={24} rx={5} fill={art.fridgeSide} {...thin} />
      <Rect x={933} y={402} width={60} height={423} rx={24} fill={art.fridgeSide} {...bold} />
      <Rect x={955} y={398} width={178} height={427} rx={24} fill={art.fridge} {...bold} />
      <Rect x={955} y={533} width={178} height={15} fill={art.fridgeSide} {...bold} />
      <Rect x={972} y={503} width={63} height={14} rx={7} fill={art.fridge} {...thin} />
      <Rect x={972} y={566} width={63} height={14} rx={7} fill={art.fridge} {...thin} />
    </G>
  );
}

/** 오리 앞을 가리는 조리대와 아래 수납장 */
function Counter() {
  return (
    <G>
      <Rect x={-10} y={804} width={940} height={31} fill={art.woodDeep} {...bold} />
      <Rect x={-10} y={618} width={947} height={188} fill={art.wood} {...bold} />
      <Path d="M111 620 V804 M248 620 V804 M432 620 V804 M577 620 V804 M721 620 V804" fill="none" {...thin} />
      <Rect x={-10} y={639} width={239} height={152} rx={3} fill="none" {...thin} />
      <Rect x={266} y={637} width={149} height={41} rx={3} fill="none" {...thin} />
      <Rect x={266} y={693} width={149} height={44} rx={3} fill="none" {...thin} />
      <Rect x={266} y={750} width={149} height={43} rx={3} fill="none" {...thin} />
      <Rect x={451} y={639} width={251} height={152} rx={3} fill="none" {...thin} />
      <Rect x={738} y={637} width={182} height={41} rx={3} fill="none" {...thin} />
      <Rect x={738} y={690} width={182} height={103} rx={3} fill="none" {...thin} />
      <Path d="M828 690 V793" fill="none" {...thin} />
      {CABINET_KNOBS.map(([cx, cy]) => (
        <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={8} fill={art.woodDeep} {...thin} />
      ))}
      <Rect x={-10} y={598} width={955} height={22} rx={3} fill={art.woodEdge} {...bold} />
      <Path d="M-10 577 H903 L943 598 H-10 Z" fill={art.wood} {...bold} />
    </G>
  );
}
