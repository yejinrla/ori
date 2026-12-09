import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { art } from '../theme';

export type DuckProp = 'none' | 'book' | 'pan' | 'letter';

/**
 * 표정. 몸과 모자는 그대로 두고 눈·부리·작은 기호만 바꾼다.
 * - default: 평소 / happy: 기록했을 때 / surprised: 새 편지
 * - cheer: 첫 기록을 권할 때 / sleepy: 기록 없는 날 / sad: 검색 결과 없음·오류
 */
export type DuckMood = 'default' | 'happy' | 'surprised' | 'cheer' | 'sleepy' | 'sad';

const line = {
  stroke: art.outline,
  strokeWidth: 2.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/*
 * 오리 원본은 1024×1024 그림(GPT로 만든 기본 오리를 따라 그림)의 좌표로 그렸다.
 * (52, 100)에서 시작하는 924×924 정사각형이 오리를 감싸고, 이를 120×120으로 줄여서
 * 다른 화면·장면에서는 예전처럼 120 격자로 다룬다.
 */
const CROP_X = 52;
const CROP_Y = 100;
const CROP_SIZE = 924;
const TO_GRID = 120 / CROP_SIZE;

/** 화면 크기에 따른 선 굵기(원본 좌표 단위). 작을수록 굵게 해서 화면에서 약 1.8px을 유지한다. */
export function duckLineWidth(size: number) {
  return Math.min(24, Math.max(11, (1.8 * CROP_SIZE) / size));
}

/**
 * 요리사 모자를 쓴 하얀 오리. 120×120 좌표계의 <G>라서 다른 Svg 안에 transform으로 얹을 수 있다.
 * 몸 아래쪽(y=120)은 열려 있어서 카드 가장자리에서 빼꼼 내다보는 모양으로 쓴다.
 */
export function DuckFigure({
  holding = 'none',
  mood = 'default',
  lineWidth = 16,
}: {
  holding?: DuckProp;
  mood?: DuckMood;
  /** 원본(1024) 좌표 단위 선 굵기. Duck은 크기에 맞춰 자동으로 정한다. */
  lineWidth?: number;
}) {
  const stroke = {
    stroke: art.outline,
    strokeWidth: lineWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <G transform={`scale(${TO_GRID}) translate(${-CROP_X} ${-CROP_Y})`}>
      {/* 면: 머리+몸, 모자 */}
      <Path
        d="M358 420 C318 462 292 520 292 590 C292 640 310 672 336 692 C244 735 172 820 166 930 C164 975 167 1000 172 1040 L858 1040 C863 1000 866 970 862 930 C852 840 800 750 742 697 C760 680 772 662 778 640 L782 566 C778 552 770 540 762 530 C755 455 712 400 657 372 L660 340 L356 340 Z"
        fill={art.duck}
      />
      <Path
        d="M350 352 C298 354 266 320 266 272 C266 222 306 184 352 184 C360 184 368 186 374 190 C392 140 438 112 490 112 C535 112 565 128 580 150 C596 140 616 138 636 138 C680 138 708 172 708 214 C708 260 680 292 645 300 L352 350 Z"
        fill={art.duck}
      />
      <Path
        d="M336 296 C350 310 366 318 382 320 M405 252 C412 272 425 285 440 292 M578 228 C576 250 568 265 558 275 M645 250 C636 265 625 275 612 280"
        fill="none"
        stroke={art.duckShade}
        strokeWidth={lineWidth * 0.75}
        strokeLinecap="round"
      />

      {/* 윤곽선: 이음매마다 살짝 튀어나온 끝이 손그림 느낌을 낸다 */}
      <Path
        d="M350 352 C298 354 266 320 266 272 C266 222 306 184 352 184 C362 184 370 186 376 190 L377 199 M372 192 C392 140 438 112 490 112 C535 112 572 132 588 168 M578 152 C596 140 616 138 636 138 C680 138 708 172 708 214 C708 260 680 292 645 300 M358 420 C318 462 292 520 292 590 C292 640 310 672 340 696 M657 372 C712 400 755 455 762 530 C770 540 778 552 782 566 M778 640 C770 665 755 685 732 705 M328 688 C244 735 172 820 166 930 C164 970 167 1000 172 1030 M742 697 C800 750 852 840 862 930 C866 970 863 1000 858 1030"
        fill="none"
        {...stroke}
      />
      {holding === 'none' && mood !== 'cheer' ? (
        <Path
          d="M312 798 C285 815 262 838 254 866 M270 866 C248 880 230 895 230 912 C230 928 250 932 272 930 C270 956 302 968 338 966 C402 962 450 912 450 860 C448 840 447 826 446 815"
          fill="none"
          {...stroke}
        />
      ) : null}
      {/* 모자 띠 */}
      <Path d="M352 342 C408 299 558 270 640 292 L662 370 C590 358 450 368 356 418 Z" fill={art.duck} {...stroke} />

      {/* 얼굴 */}
      {mood === 'surprised' || mood === 'sad' ? null : <Ellipse cx={466} cy={586} rx={45} ry={32} fill={art.blush} />}
      <DuckEyes mood={mood} lineWidth={lineWidth} />
      {mood === 'happy' || mood === 'surprised' || mood === 'cheer' ? (
        <G>
          <Path
            d="M556 608 C600 618 740 622 816 612 C806 676 744 712 680 712 C614 712 570 670 556 608 Z"
            fill={art.mouth}
            {...stroke}
          />
          <Path d="M600 682 C640 708 730 712 776 676 C760 664 720 662 690 668 C660 662 620 664 600 682 Z" fill={art.tongue} />
          <Path d="M590 690 C630 716 730 718 780 684" fill="none" {...stroke} />
          <Path
            d="M540 604 C545 588 560 584 578 572 C598 556 615 530 650 528 C680 527 700 550 730 562 C755 571 790 566 812 572 C832 578 836 604 822 614 C780 628 690 630 610 624 C575 620 544 616 540 604 Z"
            fill={art.bill}
            {...stroke}
          />
        </G>
      ) : (
        <G>
          <Path
            d="M540 604 C545 588 560 584 578 572 C598 556 615 530 650 528 C680 527 700 550 730 562 C755 571 790 566 812 572 C832 578 836 604 822 614 C812 622 798 622 790 624 C786 646 760 656 712 660 C660 664 600 660 566 646 C545 638 536 622 540 604 Z"
            fill={art.bill}
            {...stroke}
          />
          <Path
            d={
              mood === 'sad'
                ? 'M572 628 C630 606 720 604 796 624'
                : 'M568 610 C610 630 660 630 700 622 C740 615 770 612 796 618'
            }
            fill="none"
            stroke={art.outline}
            strokeWidth={lineWidth * 0.82}
            strokeLinecap="round"
          />
        </G>
      )}
      <MoodMarks mood={mood} holding={holding} lineWidth={lineWidth} stroke={stroke} />

      {holding === 'book' ? (
        <G>
          <Path d="M474 742 L712 800 L662 1040 L428 982 Z" fill={art.bookCover} {...stroke} />
          <Path d="M712 800 L906 728 L852 960 L662 1040 Z" fill={art.bookCoverDark} {...stroke} />
          <Path
            d="M486 738 C566 712 660 734 712 792 C760 732 836 700 898 714 L906 728 L712 800 L474 742 Z"
            fill={art.paper}
            {...stroke}
          />
          <Path
            d="M520 738 C592 724 660 744 704 784 M752 770 C800 740 848 726 888 728"
            fill="none"
            stroke={art.pageLine}
            strokeWidth={lineWidth * 0.75}
            strokeLinecap="round"
          />
          <LeftMitt stroke={stroke} />
          <RightMitt stroke={stroke} />
        </G>
      ) : null}

      {holding === 'pan' ? (
        // 보는 쪽(오른쪽) 앞으로 팬을 내밀고, 뒤쪽 날개가 몸을 가로질러 손잡이를 잡는다
        <G>
          <Path
            d="M827 812 C811 790 843 780 827 756 M777 800 C761 778 793 768 777 742 M727 812 C711 790 743 780 727 756"
            fill="none"
            stroke={art.steam}
            strokeWidth={lineWidth}
            strokeLinecap="round"
          />
          <Path d="M631 902 L501 870" fill="none" stroke={art.outline} strokeWidth={lineWidth * 3.4} strokeLinecap="round" />
          <Path d="M631 902 L501 870" fill="none" stroke={art.pan} strokeWidth={lineWidth * 1.6} strokeLinecap="round" />
          <Ellipse cx={775} cy={906} rx={152} ry={64} fill={art.pan} {...stroke} />
          <Ellipse cx={775} cy={896} rx={118} ry={42} fill={art.panInner} />
          <Path
            d="M873 918 C823 946 723 950 671 924"
            fill="none"
            stroke={art.panRim}
            strokeWidth={lineWidth * 0.7}
            strokeLinecap="round"
          />
          <Path d="M262 880 C300 934 380 948 458 926" fill="none" {...stroke} />
          <Path
            d="M511 832 C469 818 427 842 429 880 C431 910 461 928 491 922 C477 906 483 892 501 888 C485 876 491 858 511 856 C523 850 523 838 511 832 Z"
            fill={art.duck}
            {...stroke}
          />
        </G>
      ) : null}

      {holding === 'letter' ? (
        <G>
          <Path d="M474 757 L820 720 L845 955 L501 996 Z" fill={art.paper} {...stroke} />
          <Path d="M478 762 L668 872 L816 726" fill="none" {...stroke} />
          <Path
            d="M505 990 L640 884 M841 950 L700 866"
            fill="none"
            stroke={art.outline}
            strokeWidth={lineWidth * 0.75}
            strokeLinecap="round"
          />
          <Path
            d="M668 900 C640 880 626 866 632 850 C638 836 658 834 668 850 C678 834 698 836 704 850 C710 866 696 880 668 900 Z"
            fill={art.heart}
            {...stroke}
            strokeWidth={lineWidth * 0.7}
          />
          <LeftMitt stroke={stroke} />
          <RightMitt stroke={stroke} />
        </G>
      ) : null}
    </G>
  );
}

const SPARK = 'M0 -46 L13 -13 L46 0 L13 13 L0 46 L-13 13 L-46 0 L-13 -13 Z';

/** 표정별 눈과 눈썹 */
function DuckEyes({ mood, lineWidth }: { mood: DuckMood; lineWidth: number }) {
  const eyeLine = { fill: 'none', stroke: art.outline, strokeLinecap: 'round' as const };
  switch (mood) {
    case 'happy':
      return <Path d="M492 534 Q518 492 544 534 M692 526 Q711 488 730 526" {...eyeLine} strokeWidth={lineWidth * 1.15} />;
    case 'sleepy':
      return <Path d="M492 518 Q518 550 544 518 M692 510 Q711 540 730 510" {...eyeLine} strokeWidth={lineWidth * 1.1} />;
    case 'surprised':
      return (
        <G>
          <Circle cx={518} cy={522} r={34} fill={art.outline} />
          <Circle cx={530} cy={508} r={11} fill="#FFFFFF" />
          <Circle cx={713} cy={512} r={28} fill={art.outline} />
          <Circle cx={722} cy={500} r={9} fill="#FFFFFF" />
        </G>
      );
    case 'sad':
      return (
        <G>
          <Ellipse cx={518} cy={532} rx={19} ry={24} fill={art.outline} />
          <Ellipse cx={711} cy={524} rx={15} ry={22} fill={art.outline} />
          <Path d="M474 478 L546 456 M744 466 L686 448" {...eyeLine} strokeWidth={lineWidth} />
        </G>
      );
    default:
      return (
        <G>
          <Ellipse cx={518} cy={524} rx={22} ry={30} fill={art.outline} />
          <Circle cx={526} cy={512} r={8} fill="#FFFFFF" />
          <Ellipse cx={711} cy={516} rx={17} ry={27} fill={art.outline} />
          <Circle cx={707} cy={505} r={7} fill="#FFFFFF" />
          {mood === 'cheer' ? <Path d="M474 462 L548 480 M748 452 L690 470" {...eyeLine} strokeWidth={lineWidth} /> : null}
        </G>
      );
  }
}

/** 표정에 곁들이는 작은 기호: 반짝이, 느낌표, 불끈 주먹, z, 땀방울 */
function MoodMarks({
  mood,
  holding,
  lineWidth,
  stroke,
}: {
  mood: DuckMood;
  holding: DuckProp;
  lineWidth: number;
  stroke: StrokeProps;
}) {
  switch (mood) {
    case 'happy':
      return (
        <G>
          <Path transform="translate(880 300) scale(1.1)" d={SPARK} fill={art.sparkle} {...stroke} strokeWidth={(lineWidth * 0.6) / 1.1} />
          <Path transform="translate(190 430) scale(0.75)" d={SPARK} fill={art.sparkle} {...stroke} strokeWidth={(lineWidth * 0.6) / 0.75} />
        </G>
      );
    case 'surprised':
      return (
        <G>
          <Path d="M902 178 L888 290" stroke={art.outline} strokeWidth={lineWidth * 1.6} strokeLinecap="round" />
          <Circle cx={883} cy={336} r={15} fill={art.outline} />
        </G>
      );
    case 'cheer':
      // 손에 든 게 있으면 주먹을 들 수 없으니 표정만 바꾼다
      return holding === 'none' ? (
        <G>
          <Path d="M196 900 C240 900 300 870 352 822" fill="none" {...stroke} />
          <Path
            d="M362 712 C410 690 470 706 480 752 C490 796 460 830 418 832 C378 834 348 806 346 772 C344 744 350 722 362 712 Z"
            fill={art.duck}
            {...stroke}
          />
          <Path d="M318 690 L290 656 M300 748 L258 744" fill="none" stroke={art.sparkle} strokeWidth={lineWidth} strokeLinecap="round" />
        </G>
      ) : null;
    case 'sleepy':
      return (
        <Path
          d="M842 280 L900 280 L842 346 L900 346 M920 170 L960 170 L920 216 L960 216"
          fill="none"
          stroke={art.snore}
          strokeWidth={lineWidth * 1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case 'sad':
      return (
        <Path
          d="M224 360 C196 410 196 438 224 438 C252 438 252 410 224 360 Z"
          fill={art.sky}
          stroke={art.outline}
          strokeWidth={lineWidth * 0.75}
          strokeLinejoin="round"
        />
      );
    default:
      return null;
  }
}

type StrokeProps = {
  stroke: string;
  strokeWidth: number;
  strokeLinecap: 'round';
  strokeLinejoin: 'round';
};

/** 왼쪽 날개: 몸에서 나온 팔 선 + 물건을 쥔 둥근 손 */
function LeftMitt({ stroke }: { stroke: StrokeProps }) {
  return (
    <>
      <Path d="M262 880 C300 936 382 950 440 926" fill="none" {...stroke} />
      <Path
        d="M398 792 C442 774 498 787 508 826 C516 856 497 876 478 880 C494 892 492 916 466 918 C428 922 388 902 372 870 C360 840 368 804 398 792 Z"
        fill={art.duck}
        {...stroke}
      />
    </>
  );
}

/** 오른쪽 날개: 물건 가장자리를 감싼 손 (손가락 쪽이 물건 위로 겹친다) */
function RightMitt({ stroke }: { stroke: StrokeProps }) {
  return (
    <Path
      d="M856 800 C900 792 928 830 924 872 C920 908 896 934 866 932 C876 914 868 899 852 895 C868 881 866 861 850 853 C866 841 862 816 846 809 Z"
      fill={art.duck}
      {...stroke}
    />
  );
}

/** 오리 한 마리. 기본은 정사각형, 아래가 잘린 빼꼼 모양. */
export function Duck({
  size = 96,
  holding = 'none',
  mood = 'default',
  style,
  label,
}: {
  size?: number;
  holding?: DuckProp;
  mood?: DuckMood;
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
      <Svg width={size} height={size} viewBox="0 0 120 120">
        <DuckFigure holding={holding} mood={mood} lineWidth={duckLineWidth(size)} />
      </Svg>
    </View>
  );
}

const SCENE_W = 340;
const SCENE_H = 250;
const KITCHEN_SCENE_ASPECT = SCENE_W / SCENE_H;

/** 홈 화면의 주방: 아치형 창, 펜던트 조명, 선반, 냉장고, 식탁에서 레시피 북을 읽는 오리 */
export function KitchenScene({ style }: { style?: StyleProp<ViewStyle> }) {
  const checkXs = [86, 108, 130, 152, 174, 196, 218, 240, 262];
  return (
    <View style={[{ width: '100%', aspectRatio: KITCHEN_SCENE_ASPECT }, style]} importantForAccessibility="no-hide-descendants">
    <Svg width="100%" height="100%" viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}>
      <Rect x={0} y={0} width={SCENE_W} height={SCENE_H} fill={art.wall} />

      {/* 창문 */}
      <Path d="M12 130 V60 A48 48 0 0 1 108 60 V130 Z" fill="#F4E1C8" {...line} />
      <Path d="M22 126 V62 A38 38 0 0 1 98 62 V126 Z" fill={art.sky} {...line} />
      <Path
        d="M32 76 C32 70 40 68 43 72 C45 66 55 66 56 73 C62 72 64 79 58 80 H35 C31 80 30 77 32 76 Z"
        fill="#FFFFFF"
      />
      <Path d="M70 98 C70 94 75 93 77 95.5 C78.5 92 84 92 85 96 C89 96 89.5 100.5 86 100.5 H72 C69.5 100.5 69 98.6 70 98 Z" fill="#FFFFFF" />
      <Path d="M60 24 V126 M22 84 H98" fill="none" {...line} />
      <Rect x={6} y={124} width={108} height={9} rx={3} fill={art.wood} {...line} />
      {/* 창가 화분 */}
      <Path d="M27 111 C20 105 18 96 25 94 C29 99 30 105 30 111 Z" fill={art.leaf} {...line} strokeWidth={2} />
      <Path d="M31 111 C38 104 44 101 43 93 C36 95 32 103 31 111 Z" fill={art.leafDark} {...line} strokeWidth={2} />
      <Path d="M20 110 H40 L37.5 124 H22.5 Z" fill={art.pot} {...line} strokeWidth={2.2} />

      {/* 조명 빛 */}
      <Ellipse cx={206} cy={92} rx={58} ry={34} fill="#FFF6DD" opacity={0.75} />
      {/* 펜던트 조명 */}
      <Path d="M206 0 V26" fill="none" {...line} />
      <Path d="M183 48 C183 34 193 26 206 26 C219 26 229 34 229 48 Z" fill={art.lamp} {...line} />
      <Rect x={179} y={46} width={54} height={6} rx={3} fill="#E9AE46" {...line} strokeWidth={2.2} />
      <Circle cx={206} cy={57} r={4.5} fill="#FFF3C4" {...line} strokeWidth={2} />

      {/* 선반 */}
      <Rect x={244} y={50} width={14} height={18} rx={4} fill="#FFF4E2" {...line} strokeWidth={2.2} />
      <Rect x={242.5} y={45} width={17} height={6} rx={2.5} fill={art.pot} {...line} strokeWidth={2} />
      <Rect x={264} y={54} width={13} height={14} rx={3.5} fill="#FFF4E2" {...line} strokeWidth={2.2} />
      <Rect x={262.5} y={49.5} width={16} height={5.5} rx={2.5} fill={art.lamp} {...line} strokeWidth={2} />
      <Path d="M296 54 C286 48 285 37 293 35 C298 40 299 47 299 54 Z" fill={art.leaf} {...line} strokeWidth={2} />
      <Path d="M301 54 C309 46 316 43 314 34 C306 37 302 45 301 54 Z" fill={art.leafDark} {...line} strokeWidth={2} />
      <Path d="M303 55 C312 52 320 53 322 46 C314 44 307 48 303 55 Z" fill={art.leaf} {...line} strokeWidth={2} />
      <Path d="M289 53 H313 L310 68 H292 Z" fill={art.pot} {...line} strokeWidth={2.2} />
      <Rect x={236} y={68} width={100} height={7} rx={3} fill={art.wood} {...line} />
      <Path d="M248 75 V84 M324 75 V84" fill="none" {...line} />

      {/* 아래 수납장과 조리대 */}
      <Rect x={-4} y={150} width={348} height={110} fill="#F0D4B1" {...line} />
      <Rect x={-4} y={142} width={348} height={10} rx={3} fill={art.wood} {...line} />
      <Rect x={8} y={162} width={44} height={84} rx={5} fill="#F4DCBD" {...line} strokeWidth={2.2} />
      <Circle cx={44} cy={196} r={2.6} fill={art.outline} />

      {/* 냉장고 */}
      <Rect x={284} y={94} width={66} height={170} rx={12} fill="#FFF7EC" {...line} />
      <Path d="M284 142 H350 M295 106 V128 M295 154 V184" fill="none" {...line} strokeWidth={3} />
      <Circle cx={324} cy={114} r={7} fill="#F8D66E" {...line} strokeWidth={2} />
      <Path d="M327 115 C329 113.5 333 113.6 334 115.2 C333 117 329 117.2 327 116.4 Z" fill={art.bill} stroke={art.outline} strokeWidth={1.4} strokeLinejoin="round" />
      <Circle cx={322.6} cy={112.4} r={1.1} fill={art.outline} />

      {/* 레시피 북을 읽는 오리 */}
      <G transform="translate(80 50) scale(1.1)">
        <DuckFigure holding="book" lineWidth={18} />
      </G>

      {/* 식탁보 */}
      <Path d="M58 194 C58 184 66 178 78 178 H278 C290 178 298 184 298 194 V254 H58 Z" fill={art.cloth} />
      {checkXs.map((x) => (
        <Path key={x} d={`M${x} 182 V254`} stroke={art.clothLine} strokeWidth={6} opacity={0.55} />
      ))}
      <Path d="M60 200 H296 M60 222 H296 M60 244 H296" stroke={art.clothLine} strokeWidth={6} opacity={0.55} />
      <Path d="M58 194 C58 184 66 178 78 178 H278 C290 178 298 184 298 194 V254 H58 Z" fill="none" {...line} />

      {/* 머그컵 */}
      <Path d="M238 166 C232 160 240 156 236 150 M248 166 C242 160 250 156 246 150" fill="none" stroke="#D9C3A6" strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M258 175 C268 175 268 161 258 162" fill="none" {...line} strokeWidth={3} />
      <Path d="M228 160 H260 V178 C260 184 255 188 249 188 H239 C233 188 228 184 228 178 Z" fill="#FFFFFF" {...line} />
      <Circle cx={244} cy={174} r={5} fill={art.lamp} stroke={art.outline} strokeWidth={1.6} />
    </Svg>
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

/** 제목 옆에 붙는 작은 요리사 모자 (오리 모자와 같은 모양) */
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
