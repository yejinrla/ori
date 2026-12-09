import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors } from '../theme';

export type IconName =
  | 'search'
  | 'close'
  | 'heart'
  | 'clock'
  | 'star'
  | 'plus'
  | 'back'
  | 'edit'
  | 'check'
  | 'external'
  | 'play'
  | 'bowl'
  | 'chevron'
  | 'utensils'
  | 'tag'
  | 'bulb';

const HEART = 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z';
const STAR = 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z';

export function Icon({
  name,
  size = 20,
  color = colors.ink,
  fill = 'none',
  strokeWidth = 2,
}: {
  name: IconName;
  size?: number;
  color?: string;
  /** heart, star 등 면을 채울 때 */
  fill?: string;
  strokeWidth?: number;
}) {
  const stroke = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'search' ? (
        <>
          <Circle cx={11} cy={11} r={7} {...stroke} />
          <Path d="M20 20l-3.5-3.5" {...stroke} />
        </>
      ) : null}
      {name === 'close' ? <Path d="M6 6l12 12M18 6L6 18" {...stroke} /> : null}
      {name === 'heart' ? <Path d={HEART} {...stroke} fill={fill} /> : null}
      {name === 'clock' ? (
        <>
          <Circle cx={12} cy={12} r={9} {...stroke} />
          <Path d="M12 7v5l3 2" {...stroke} />
        </>
      ) : null}
      {name === 'star' ? <Path d={STAR} fill={color} /> : null}
      {name === 'plus' ? <Path d="M12 5v14M5 12h14" {...stroke} /> : null}
      {name === 'back' ? <Path d="M15 5l-7 7 7 7" {...stroke} /> : null}
      {name === 'edit' ? <Path d="M4 20h4L19 9l-4-4L4 16z" {...stroke} /> : null}
      {name === 'check' ? <Path d="M5 12.5l4.5 4.5L19 7.5" {...stroke} /> : null}
      {name === 'external' ? (
        <Path
          d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"
          {...stroke}
        />
      ) : null}
      {name === 'play' ? (
        <>
          <Rect x={3} y={5} width={18} height={14} rx={4} {...stroke} />
          <Path d="M10 9.5v5l4.5-2.5z" {...stroke} />
        </>
      ) : null}
      {name === 'bowl' ? (
        <>
          <Path d="M3 12h18a9 9 0 0 1-18 0z" {...stroke} />
          <Path d="M8.5 8.5c0-1.3 1-1.7 1-3M12 8.5c0-1.3 1-1.7 1-3M15.5 8.5c0-1.3 1-1.7 1-3" {...stroke} />
        </>
      ) : null}
      {name === 'chevron' ? <Path d="M9 5l7 7-7 7" {...stroke} /> : null}
      {name === 'utensils' ? (
        <Path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v5M9 3v5M17 21V3c-2.2 1.2-3 3.6-3 6.5V13h3" {...stroke} />
      ) : null}
      {name === 'tag' ? (
        <>
          <Path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.1 8.1a1 1 0 0 1-1.4 0l-7.4-7.4a1 1 0 0 1-.3-.7z" {...stroke} />
          <Circle cx={8.5} cy={8.5} r={1.4} {...stroke} />
        </>
      ) : null}
      {name === 'bulb' ? (
        <Path
          d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"
          {...stroke}
          fill={fill}
        />
      ) : null}
    </Svg>
  );
}
