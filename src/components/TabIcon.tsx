import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors } from '../theme';

export type TabIconName = 'home' | 'book' | 'calendar' | 'person';

/** 하단 탭 아이콘. 선택된 탭은 꿀색으로 면을 채운다. */
export function TabIcon({ name, active }: { name: TabIconName; active: boolean }) {
  const stroke = active ? colors.primary : colors.muted;
  const fill = active ? colors.honey : 'none';
  const common = {
    stroke,
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <Svg width={26} height={26} viewBox="0 0 24 24">
      {name === 'home' ? (
        <>
          <Path d="M3.8 10.6 12 3.8l8.2 6.8v8.6a1.6 1.6 0 0 1-1.6 1.6H5.4a1.6 1.6 0 0 1-1.6-1.6z" fill={fill} {...common} />
          <Path d="M9.8 20.8v-5.2h4.4v5.2" fill={active ? colors.card : 'none'} {...common} />
        </>
      ) : null}
      {name === 'book' ? (
        <>
          <Path d="M12 6.4C10 4.9 7 4.4 3.8 4.9v13.8c3.2-.5 6.2 0 8.2 1.5 2-1.5 5-2 8.2-1.5V4.9c-3.2-.5-6.2 0-8.2 1.5z" fill={fill} {...common} />
          <Path d="M12 6.4v13.8" fill="none" {...common} />
        </>
      ) : null}
      {name === 'calendar' ? (
        <>
          <Rect x={3.8} y={5.2} width={16.4} height={15.4} rx={3} fill={fill} {...common} />
          <Path d="M3.8 10h16.4M8.4 3.2v3.6M15.6 3.2v3.6" fill="none" {...common} />
          <Circle cx={8.6} cy={14.6} r={1.1} fill={stroke} />
          <Circle cx={12} cy={14.6} r={1.1} fill={stroke} />
          <Circle cx={15.4} cy={14.6} r={1.1} fill={stroke} />
        </>
      ) : null}
      {name === 'person' ? (
        <>
          <Circle cx={12} cy={8.4} r={3.9} fill={fill} {...common} />
          <Path d="M4.6 20.4c0-4 3.3-6.6 7.4-6.6s7.4 2.6 7.4 6.6z" fill={fill} {...common} />
        </>
      ) : null}
    </Svg>
  );
}
