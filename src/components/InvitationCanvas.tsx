import React from 'react';
import type {
  HostTier,
  InvitationLayoutMode,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export interface InvitationContent {
  introLine: string;
  titleLine1: string;
  titleLine2: string;
  dateLine: string;
  timeLine: string;
  venueLine: string;
  hostName: string;
  addressLine1: string;
  addressLine2: string;
  rsvpPrompt: string;
  phone: string;
  email: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Fine black & white etched linework for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1F2421]', 'bg-[#7A827D]'],
  },
  {
    id: 'festive-ribbon',
    name: 'Festive Ribbon',
    description: 'Warm parchment, crimson bow, pine garland & gingerbread',
    isPro: true,
    swatchClasses: ['bg-[#F4EFE2]', 'bg-[#A8261E]', 'bg-[#2E4F34]'],
  },
  {
    id: 'evergreen-gold',
    name: 'Evergreen Gold',
    description: 'Cream cardstock, deep spruce boughs & antique gold',
    isPro: true,
    swatchClasses: ['bg-[#FAF7F0]', 'bg-[#1E4332]', 'bg-[#B58E43]'],
  },
  {
    id: 'winter-midnight',
    name: 'Winter Midnight',
    description: 'Frost ivory, deep navy ribbon & cranberry holiday roses',
    isPro: true,
    swatchClasses: ['bg-[#F5F7FA]', 'bg-[#1C304A]', 'bg-[#9E2F38]'],
  },
];

interface InvitationVectorPalette {
  isLineArt: boolean;
  pageFill: string;
  cardFill: string;
  inkPrimary: string;
  inkSecondary: string;
  inkSoft: string;
  dividerColor: string;
  ribbonMain: string;
  ribbonDark: string;
  ribbonLight: string;
  pineDark: string;
  pineMid: string;
  pineLight: string;
  hollyFill: string;
  hollyStroke: string;
  hollyVein: string;
  berryMain: string;
  berryDark: string;
  berryHighlight: string;
  stemColor: string;
  roseDark: string;
  roseMid: string;
  roseHighlight: string;
  gingerMain: string;
  gingerDark: string;
  gingerRoof: string;
  icingFill: string;
  icingStroke: string;
  windowGlow: string;
  windowMullion: string;
  doorFill: string;
  watermarkFill: string;
}

const THEME_PALETTES: Record<ThemeId, InvitationVectorPalette> = {
  'ink-saver': {
    isLineArt: true,
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    inkPrimary: '#1A1E1B',
    inkSecondary: '#2F3631',
    inkSoft: '#4A524D',
    dividerColor: '#1A1E1B',
    ribbonMain: '#222624',
    ribbonDark: '#111412',
    ribbonLight: '#FFFFFF',
    pineDark: '#232825',
    pineMid: '#48504B',
    pineLight: '#707873',
    hollyFill: '#FFFFFF',
    hollyStroke: '#222624',
    hollyVein: '#4D5550',
    berryMain: '#2D322F',
    berryDark: '#161917',
    berryHighlight: '#FFFFFF',
    stemColor: '#2B302D',
    roseDark: '#242826',
    roseMid: '#E8EAE8',
    roseHighlight: '#FFFFFF',
    gingerMain: '#F5F6F5',
    gingerDark: '#DFE2E0',
    gingerRoof: '#ECEEEC',
    icingFill: '#FFFFFF',
    icingStroke: '#242826',
    windowGlow: '#FFFFFF',
    windowMullion: '#242826',
    doorFill: '#E5E7E5',
    watermarkFill: '#94A3B8',
  },
  'festive-ribbon': {
    isLineArt: false,
    pageFill: '#F4EFE2',
    cardFill: '#F4EFE2',
    inkPrimary: '#232B21',
    inkSecondary: '#2F382D',
    inkSoft: '#4B5246',
    dividerColor: '#232B21',
    ribbonMain: '#A8261E',
    ribbonDark: '#751510',
    ribbonLight: '#D2655B',
    pineDark: '#233F29',
    pineMid: '#375A3C',
    pineLight: '#587A56',
    hollyFill: '#2C4A32',
    hollyStroke: '#1D3321',
    hollyVein: '#587859',
    berryMain: '#B9241D',
    berryDark: '#7C1511',
    berryHighlight: '#E68A7E',
    stemColor: '#4E3828',
    roseDark: '#7A1915',
    roseMid: '#AD2B23',
    roseHighlight: '#D4665A',
    gingerMain: '#A6754B',
    gingerDark: '#825735',
    gingerRoof: '#95653E',
    icingFill: '#FAF6EC',
    icingStroke: '#D8CEBC',
    windowGlow: '#F2DCA6',
    windowMullion: '#6A4426',
    doorFill: '#BA8B60',
    watermarkFill: '#9E9687',
  },
  'evergreen-gold': {
    isLineArt: false,
    pageFill: '#FAF7F0',
    cardFill: '#FAF7F0',
    inkPrimary: '#1A2E23',
    inkSecondary: '#2A4134',
    inkSoft: '#4D6154',
    dividerColor: '#B58E43',
    ribbonMain: '#1E4634',
    ribbonDark: '#122E21',
    ribbonLight: '#B58E43',
    pineDark: '#173427',
    pineMid: '#28513D',
    pineLight: '#49735C',
    hollyFill: '#1E4332',
    hollyStroke: '#11291E',
    hollyVein: '#C5A057',
    berryMain: '#B58E43',
    berryDark: '#826126',
    berryHighlight: '#E8D29B',
    stemColor: '#4B3E2A',
    roseDark: '#7B2323',
    roseMid: '#A53533',
    roseHighlight: '#D2726C',
    gingerMain: '#976844',
    gingerDark: '#734C2F',
    gingerRoof: '#845938',
    icingFill: '#FCF9F2',
    icingStroke: '#D7CDB9',
    windowGlow: '#F4E1AC',
    windowMullion: '#593A21',
    doorFill: '#AF815B',
    watermarkFill: '#9BA69E',
  },
  'winter-midnight': {
    isLineArt: false,
    pageFill: '#F5F7FA',
    cardFill: '#F5F7FA',
    inkPrimary: '#1C304A',
    inkSecondary: '#2C425E',
    inkSoft: '#4D627B',
    dividerColor: '#1C304A',
    ribbonMain: '#203857',
    ribbonDark: '#122238',
    ribbonLight: '#6885A8',
    pineDark: '#233B4E',
    pineMid: '#37566D',
    pineLight: '#5C7B91',
    hollyFill: '#29455B',
    hollyStroke: '#192C3D',
    hollyVein: '#7090A6',
    berryMain: '#9E2F38',
    berryDark: '#6E1B22',
    berryHighlight: '#D67B82',
    stemColor: '#3E4752',
    roseDark: '#6B1C25',
    roseMid: '#9E2F38',
    roseHighlight: '#CF6F77',
    gingerMain: '#946B4C',
    gingerDark: '#704E35',
    gingerRoof: '#825B3E',
    icingFill: '#F9FAFC',
    icingStroke: '#CED6E0',
    windowGlow: '#F3DFAC',
    windowMullion: '#573B26',
    doorFill: '#AA8161',
    watermarkFill: '#94A3B8',
  },
};

const SERIF_FONT = '"Times", Georgia, serif';
const CARD_W = 360;
const CARD_H = 504;

function fitFontSize(
  text: string,
  baseSize: number,
  minSize: number,
  maxWidthPt: number,
  avgWidthFactor: number,
  extraTracking = 0
): number {
  const len = text.trim().length;
  if (len === 0) {
    return baseSize;
  }
  const estimated = len * (baseSize * avgWidthFactor + extraTracking);
  if (estimated <= maxWidthPt) {
    return baseSize;
  }
  const ratio = maxWidthPt / estimated;
  return Math.max(minSize, Number((baseSize * ratio).toFixed(2)));
}

interface PineBranchSpec {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  needles: number;
  needleLen: number;
  spreadAngle: number;
}

function PineBranch({
  spec,
  palette,
}: {
  spec: PineBranchSpec;
  palette: InvitationVectorPalette;
}) {
  const { x0, y0, cx, cy, x1, y1, needles, needleLen, spreadAngle } = spec;
  const items: React.ReactNode[] = [];

  for (let i = 1; i <= needles; i += 1) {
    const t = i / (needles + 1);
    const inv = 1 - t;
    // Quadratic Bezier point
    const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    // Tangent
    const tx = 2 * inv * (cx - x0) + 2 * t * (x1 - cx);
    const ty = 2 * inv * (cy - y0) + 2 * t * (y1 - cy);
    const baseAngle = Math.atan2(ty, tx);

    // Taper needles slightly toward tip and base
    const taper = 0.58 + 0.42 * Math.sin(t * Math.PI);
    const len = needleLen * taper;
    const color =
      i % 3 === 0 ? palette.pineLight : i % 2 === 0 ? palette.pineMid : palette.pineDark;
    const sw = palette.isLineArt ? 0.85 : 1.25;

    for (const side of [-1, 1]) {
      const a = baseAngle + side * spreadAngle;
      const nx = px + Math.cos(a) * len;
      const ny = py + Math.sin(a) * len;
      items.push(
        <line
          key={`${i}-${side}`}
          x1={Number(px.toFixed(1))}
          y1={Number(py.toFixed(1))}
          x2={Number(nx.toFixed(1))}
          y2={Number(ny.toFixed(1))}
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      );
    }
  }

  return (
    <g>
      <path
        d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`}
        fill="none"
        stroke={palette.stemColor}
        strokeWidth={palette.isLineArt ? 1.0 : 1.4}
        strokeLinecap="round"
      />
      {items}
    </g>
  );
}

function HollyLeaf({
  x,
  y,
  rotate,
  scale = 1,
  palette,
}: {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
  palette: InvitationVectorPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 0 0 C 5 -5 10 -4 14 -10 C 13 -3 19 -1 24 -7 C 21 0 28 3 34 0 C 28 5 22 7 24 13 C 18 8 13 10 14 16 C 9 10 5 11 0 6 C -2 4 -2 2 0 0 Z"
        fill={palette.hollyFill}
        stroke={palette.hollyStroke}
        strokeWidth={palette.isLineArt ? 1.05 : 0.75}
        strokeLinejoin="round"
      />
      <line
        x1={1}
        y1={3}
        x2={30}
        y2={1}
        stroke={palette.hollyVein}
        strokeWidth={0.75}
        strokeLinecap="round"
      />
      <line
        x1={11}
        y1={2.3}
        x2={14.5}
        y2={-5.5}
        stroke={palette.hollyVein}
        strokeWidth={0.55}
        strokeLinecap="round"
      />
      <line
        x1={11}
        y1={2.5}
        x2={14}
        y2={11}
        stroke={palette.hollyVein}
        strokeWidth={0.55}
        strokeLinecap="round"
      />
      <line
        x1={20}
        y1={1.8}
        x2={23}
        y2={-3.5}
        stroke={palette.hollyVein}
        strokeWidth={0.55}
        strokeLinecap="round"
      />
      <line
        x1={20}
        y1={2}
        x2={22.5}
        y2={8.5}
        stroke={palette.hollyVein}
        strokeWidth={0.55}
        strokeLinecap="round"
      />
    </g>
  );
}

function BerryCluster({
  berries,
  palette,
}: {
  berries: Array<{ x: number; y: number; r: number }>;
  palette: InvitationVectorPalette;
}) {
  return (
    <g>
      {berries.map((b, idx) => (
        <g key={idx}>
          <circle
            cx={b.x}
            cy={b.y}
            r={b.r}
            fill={palette.berryMain}
            stroke={palette.berryDark}
            strokeWidth={palette.isLineArt ? 0.75 : 0.45}
          />
          <circle
            cx={Number((b.x - b.r * 0.3).toFixed(1))}
            cy={Number((b.y - b.r * 0.3).toFixed(1))}
            r={Number((b.r * 0.28).toFixed(1))}
            fill={palette.berryHighlight}
          />
        </g>
      ))}
    </g>
  );
}

function HolidayRose({
  cx,
  cy,
  scale = 1,
  rotate = 0,
  palette,
}: {
  cx: number;
  cy: number;
  scale?: number;
  rotate?: number;
  palette: InvitationVectorPalette;
}) {
  const outerStroke = palette.isLineArt ? palette.roseDark : palette.roseDark;
  const strokeW = palette.isLineArt ? 0.9 : 0.45;
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
      {/* Outer scalloped petals */}
      <circle
        cx={0}
        cy={0}
        r={18.5}
        fill={palette.roseDark}
        stroke={outerStroke}
        strokeWidth={strokeW}
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={`outer-${deg}`}
          cx={0}
          cy={-11.5}
          rx={9.2}
          ry={7.6}
          transform={`rotate(${deg})`}
          fill={palette.roseMid}
          stroke={outerStroke}
          strokeWidth={strokeW}
        />
      ))}
      {/* Middle cupped petals */}
      {[30, 102, 174, 246, 318].map((deg) => (
        <ellipse
          key={`mid-${deg}`}
          cx={0}
          cy={-7.5}
          rx={7.4}
          ry={5.8}
          transform={`rotate(${deg})`}
          fill={palette.isLineArt ? palette.roseHighlight : palette.roseHighlight}
          stroke={outerStroke}
          strokeWidth={strokeW}
        />
      ))}
      {/* Inner deep petal ring */}
      {[0, 90, 180, 270].map((deg) => (
        <ellipse
          key={`inner-${deg}`}
          cx={0}
          cy={-4.2}
          rx={5.2}
          ry={4}
          transform={`rotate(${deg})`}
          fill={palette.roseMid}
          stroke={outerStroke}
          strokeWidth={strokeW}
        />
      ))}
      {/* Tight spiral rosette center */}
      <circle cx={0} cy={0} r={4.8} fill={palette.roseDark} />
      <path
        d="M -2.5 -0.8 C -2.8 -3.2 1.8 -3.8 2.8 -1.2 C 3.5 1.2 0.8 3.2 -1.6 2.4 C -3.4 1.6 -2.2 -1.4 0.2 -1.4 C 1.6 -1.4 1.8 0.4 0.4 0.8"
        fill="none"
        stroke={palette.roseHighlight}
        strokeWidth={palette.isLineArt ? 0.9 : 1.05}
        strokeLinecap="round"
      />
    </g>
  );
}

function GingerbreadHouse({ palette }: { palette: InvitationVectorPalette }) {
  const outlineColor = palette.isLineArt ? '#242826' : palette.gingerDark;
  const outlineW = palette.isLineArt ? 0.95 : 0.65;

  return (
    <g>
      {/* Chimney behind roof */}
      <rect
        x={134}
        y={380}
        width={11}
        height={16}
        rx={1}
        fill={palette.gingerDark}
        stroke={outlineColor}
        strokeWidth={outlineW}
      />
      {/* Chimney brick icing lines */}
      <line x1={135} y1={386} x2={144} y2={386} stroke={palette.icingFill} strokeWidth={0.9} />
      <line x1={135} y1={390} x2={144} y2={390} stroke={palette.icingFill} strokeWidth={0.9} />
      {/* Chimney snow cap */}
      <path
        d="M 132.5 381.5 C 132.5 378 136 377.5 139.5 378 C 143 377.5 146.5 378.5 146.5 381.5 C 146.5 383.2 144 383.8 142 383 C 140 384 137 383.8 135.5 382.8 C 134 383.4 132.5 382.8 132.5 381.5 Z"
        fill={palette.icingFill}
        stroke={palette.icingStroke}
        strokeWidth={0.7}
      />

      {/* Left shaded side gable wall */}
      <polygon
        points="109,418 117,392 126,419 126,454 109,451"
        fill={palette.gingerDark}
        stroke={outlineColor}
        strokeWidth={outlineW}
        strokeLinejoin="round"
      />

      {/* Side wall arched loft window */}
      <path
        d="M 114.5 415 L 114.5 410.5 C 114.5 407.8 119.5 407.8 119.5 410.5 L 119.5 415 Z"
        fill={palette.windowGlow}
        stroke={palette.icingFill}
        strokeWidth={1.35}
      />
      <line x1={117} y1={408.5} x2={117} y2={415} stroke={palette.windowMullion} strokeWidth={0.65} />
      <line x1={114.5} y1={412} x2={119.5} y2={412} stroke={palette.windowMullion} strokeWidth={0.65} />

      {/* Side wall lower window */}
      <rect
        x={113.5}
        y={428}
        width={8.5}
        height={13.5}
        rx={1}
        fill={palette.windowGlow}
        stroke={palette.icingFill}
        strokeWidth={1.45}
      />
      <line x1={117.75} y1={428} x2={117.75} y2={441.5} stroke={palette.windowMullion} strokeWidth={0.75} />
      <line x1={113.5} y1={434.75} x2={122} y2={434.75} stroke={palette.windowMullion} strokeWidth={0.75} />

      {/* Front main wall */}
      <rect
        x={126}
        y={419}
        width={51}
        height={36}
        fill={palette.gingerMain}
        stroke={outlineColor}
        strokeWidth={outlineW}
      />

      {/* Icing vertical corner seams & snow base */}
      <line x1={126} y1={419} x2={126} y2={455} stroke={palette.icingFill} strokeWidth={2.2} />
      <line x1={177} y1={419} x2={177} y2={455} stroke={palette.icingFill} strokeWidth={2.0} />
      <line x1={109} y1={419} x2={109} y2={451} stroke={palette.icingFill} strokeWidth={1.7} />

      {/* Piped icing swag under front eave */}
      <path
        d="M 127 424 Q 133 429 139 424 Q 145 429 151.5 424 Q 158 429 164 424 Q 170 429 176 424"
        fill="none"
        stroke={palette.icingFill}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      {[133, 145, 158, 170].map((dotX) => (
        <circle key={dotX} cx={dotX} cy={427.6} r={1.1} fill={palette.icingFill} />
      ))}

      {/* Front Left 4-Pane Window */}
      <rect
        x={131}
        y={433}
        width={11.5}
        height={11.5}
        rx={1}
        fill={palette.windowGlow}
        stroke={palette.icingFill}
        strokeWidth={1.65}
      />
      <line x1={136.75} y1={433} x2={136.75} y2={444.5} stroke={palette.windowMullion} strokeWidth={0.8} />
      <line x1={131} y1={438.75} x2={142.5} y2={438.75} stroke={palette.windowMullion} strokeWidth={0.8} />

      {/* Center Frosted Door */}
      <rect
        x={147.5}
        y={434}
        width={10}
        height={20.5}
        rx={1.2}
        fill={palette.doorFill}
        stroke={palette.icingFill}
        strokeWidth={1.65}
      />
      <rect
        x={149.8}
        y={436.6}
        width={5.4}
        height={6.5}
        rx={0.5}
        fill={palette.windowGlow}
        stroke={palette.windowMullion}
        strokeWidth={0.55}
      />
      <circle cx={155.3} cy={446.2} r={0.9} fill={palette.icingFill} />

      {/* Front Right 4-Pane Window */}
      <rect
        x={162}
        y={433}
        width={11.5}
        height={11.5}
        rx={1}
        fill={palette.windowGlow}
        stroke={palette.icingFill}
        strokeWidth={1.65}
      />
      <line x1={167.75} y1={433} x2={167.75} y2={444.5} stroke={palette.windowMullion} strokeWidth={0.8} />
      <line x1={162} y1={438.75} x2={173.5} y2={438.75} stroke={palette.windowMullion} strokeWidth={0.8} />

      {/* Front pitched roof plane */}
      <polygon
        points="117,390 171,390 181,420 125,420"
        fill={palette.gingerRoof}
        stroke={outlineColor}
        strokeWidth={outlineW}
        strokeLinejoin="round"
      />

      {/* Scalloped white icing roof shingle rows */}
      <path
        d="M 122 400 Q 126.5 404.8 131 400 Q 135.5 404.8 140 400 Q 144.5 404.8 149 400 Q 153.5 404.8 158 400 Q 162.5 404.8 167 400 Q 171 404.5 174 400"
        fill="none"
        stroke={palette.icingFill}
        strokeWidth={1.25}
        strokeLinecap="round"
      />
      <path
        d="M 124 407.5 Q 128.5 412.5 133 407.5 Q 137.5 412.5 142 407.5 Q 146.5 412.5 151 407.5 Q 155.5 412.5 160 407.5 Q 164.5 412.5 169 407.5 Q 173 412 177 407.5"
        fill="none"
        stroke={palette.icingFill}
        strokeWidth={1.25}
        strokeLinecap="round"
      />
      <path
        d="M 126 414.8 Q 130.5 419.5 135 414.8 Q 139.5 419.5 144 414.8 Q 148.5 419.5 153 414.8 Q 157.5 419.5 162 414.8 Q 166.5 419.5 171 414.8 Q 175.5 419.5 179.5 414.8"
        fill="none"
        stroke={palette.icingFill}
        strokeWidth={1.25}
        strokeLinecap="round"
      />

      {/* Thick snowy roof ridge & frosted gable trim */}
      <path
        d="M 116 390.5 C 128 387.8 158 387.8 172 390.2 C 173.5 391.2 173 393.5 171 394 C 156 392.4 130 392.6 117.5 394 Z"
        fill={palette.icingFill}
        stroke={palette.icingStroke}
        strokeWidth={0.7}
      />
      {/* Left gable snowy eave */}
      <path
        d="M 105.5 419.5 L 116.5 389.5 L 127 420.5"
        fill="none"
        stroke={palette.icingFill}
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 105.5 419.5 L 116.5 389.5 L 127 420.5"
        fill="none"
        stroke={palette.icingStroke}
        strokeWidth={0.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Front lower snowy eave lip */}
      <path
        d="M 124 420.2 C 136 422.4 147 419.6 158 421.8 C 168 422.6 176 420 182.2 420.6 C 182.8 419.2 181.5 418 179.5 418.2 L 125.5 418.2 Z"
        fill={palette.icingFill}
        stroke={palette.icingStroke}
        strokeWidth={0.65}
      />
      {/* Right roof rake icing */}
      <line
        x1={171}
        y1={390}
        x2={181.5}
        y2={420}
        stroke={palette.icingFill}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      {/* Snow drift along ground foundation */}
      <path
        d="M 107 451.5 C 117 454.5 130 456 146 456 C 161 456 172 455 180 453.2 C 181 455.2 177 457.5 169 457.6 C 152 458.2 126 458 111 454.6 C 107 453.8 106 452.5 107 451.5 Z"
        fill={palette.icingFill}
        stroke={palette.icingStroke}
        strokeWidth={0.6}
      />
    </g>
  );
}

function RibbonFrameAndBow({ palette }: { palette: InvitationVectorPalette }) {
  const leftRibbonPath =
    'M 176 42 C 150 48 128 31 94 34 C 66 36 39 42 35 66 C 32 88 46 112 43 136 C 40 160 28 179 34 202 C 41 226 46 244 37 268 C 29 292 31 312 41 334 C 49 354 34 378 33 402 C 32 428 40 452 56 463 C 64 468 74 467 84 462';
  const rightRibbonPath =
    'M 184 42 C 210 48 232 31 266 34 C 294 36 321 42 325 66 C 328 88 314 112 317 136 C 320 160 332 179 326 202 C 319 226 314 244 323 268 C 331 292 329 312 319 334 C 311 354 326 378 327 402 C 328 428 320 452 304 463 C 296 468 286 467 276 462';

  // Subtle darker fold segments along sinuous curves for dimensional ribbon feel
  const leftShadowFolds = [
    'M 42 54 C 37 60 34 68 36 78',
    'M 44 128 C 43 138 40 148 36 158',
    'M 33 196 C 36 208 42 220 44 232',
    'M 34 276 C 30 288 30 302 35 316',
    'M 38 368 C 33 382 32 398 34 414',
  ];
  const rightShadowFolds = [
    'M 318 54 C 323 60 326 68 324 78',
    'M 316 128 C 317 138 320 148 324 158',
    'M 327 196 C 324 208 318 220 316 232',
    'M 326 276 C 330 288 330 302 325 316',
    'M 322 368 C 327 382 328 398 326 414',
  ];

  return (
    <g>
      {/* Left & Right Wavy Ribbon Sides */}
      {palette.isLineArt ? (
        <g>
          <path
            d={leftRibbonPath}
            fill="none"
            stroke={palette.ribbonMain}
            strokeWidth={4.4}
            strokeLinecap="round"
          />
          <path
            d={leftRibbonPath}
            fill="none"
            stroke={palette.ribbonLight}
            strokeWidth={2.0}
            strokeLinecap="round"
          />
          <path
            d={rightRibbonPath}
            fill="none"
            stroke={palette.ribbonMain}
            strokeWidth={4.4}
            strokeLinecap="round"
          />
          <path
            d={rightRibbonPath}
            fill="none"
            stroke={palette.ribbonLight}
            strokeWidth={2.0}
            strokeLinecap="round"
          />
          {leftShadowFolds.map((d, i) => (
            <path
              key={`ls-${i}`}
              d={d}
              fill="none"
              stroke={palette.ribbonDark}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
          ))}
          {rightShadowFolds.map((d, i) => (
            <path
              key={`rs-${i}`}
              d={d}
              fill="none"
              stroke={palette.ribbonDark}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
          ))}
        </g>
      ) : (
        <g>
          <path
            d={leftRibbonPath}
            fill="none"
            stroke={palette.ribbonMain}
            strokeWidth={5.2}
            strokeLinecap="round"
          />
          <path
            d={rightRibbonPath}
            fill="none"
            stroke={palette.ribbonMain}
            strokeWidth={5.2}
            strokeLinecap="round"
          />
          {/* Subtle inner light shimmer */}
          <path
            d={leftRibbonPath}
            fill="none"
            stroke={palette.ribbonLight}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
          <path
            d={rightRibbonPath}
            fill="none"
            stroke={palette.ribbonLight}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
          {/* Richer darker ribbon turns */}
          {leftShadowFolds.map((d, i) => (
            <path
              key={`ls-${i}`}
              d={d}
              fill="none"
              stroke={palette.ribbonDark}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          ))}
          {rightShadowFolds.map((d, i) => (
            <path
              key={`rs-${i}`}
              d={d}
              fill="none"
              stroke={palette.ribbonDark}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}

      {/* Top Center Ribbon Bow */}
      <g>
        {/* Left hanging ribbon tail */}
        <path
          d="M 176 46 C 171 58 162 69 156 80 L 164 76 L 165 84 C 172 72 178 60 181 48 Z"
          fill={palette.isLineArt ? '#FFFFFF' : palette.ribbonDark}
          stroke={palette.ribbonMain}
          strokeWidth={palette.isLineArt ? 1.15 : 0.7}
          strokeLinejoin="round"
        />
        {/* Right hanging ribbon tail */}
        <path
          d="M 184 46 C 189 58 198 69 204 80 L 196 76 L 195 84 C 188 72 182 60 179 48 Z"
          fill={palette.isLineArt ? '#FFFFFF' : palette.ribbonMain}
          stroke={palette.ribbonDark}
          strokeWidth={palette.isLineArt ? 1.15 : 0.7}
          strokeLinejoin="round"
        />
        {/* Left bow loop outer */}
        <path
          d="M 177 41 C 165 25 142 25 137 38 C 133 48 144 60 158 55 C 167 52 173 47 177 44 Z"
          fill={palette.isLineArt ? '#FFFFFF' : palette.ribbonMain}
          stroke={palette.ribbonDark}
          strokeWidth={palette.isLineArt ? 1.25 : 0.8}
          strokeLinejoin="round"
        />
        {/* Left bow loop inner shadow hollow */}
        <path
          d="M 173 42 C 164 33 149 34 146 41 C 144 46 151 50 160 47 C 166 45 170 43 173 42 Z"
          fill={palette.isLineArt ? '#E5E7E5' : palette.ribbonDark}
          stroke={palette.isLineArt ? palette.ribbonMain : 'none'}
          strokeWidth={palette.isLineArt ? 0.85 : 0}
        />
        {/* Right bow loop outer */}
        <path
          d="M 183 41 C 195 25 218 25 223 38 C 227 48 216 60 202 55 C 193 52 187 47 183 44 Z"
          fill={palette.isLineArt ? '#FFFFFF' : palette.ribbonMain}
          stroke={palette.ribbonDark}
          strokeWidth={palette.isLineArt ? 1.25 : 0.8}
          strokeLinejoin="round"
        />
        {/* Right bow loop inner shadow hollow */}
        <path
          d="M 187 42 C 196 33 211 34 214 41 C 216 46 209 50 200 47 C 194 45 190 43 187 42 Z"
          fill={palette.isLineArt ? '#E5E7E5' : palette.ribbonDark}
          stroke={palette.isLineArt ? palette.ribbonMain : 'none'}
          strokeWidth={palette.isLineArt ? 0.85 : 0}
        />
        {/* Subtle highlight arcs on upper bow loops */}
        {!palette.isLineArt ? (
          <>
            <path
              d="M 143 34 C 151 28 164 29 173 37"
              fill="none"
              stroke={palette.ribbonLight}
              strokeWidth={1.2}
              strokeLinecap="round"
            />
            <path
              d="M 217 34 C 209 28 196 29 187 37"
              fill="none"
              stroke={palette.ribbonLight}
              strokeWidth={1.2}
              strokeLinecap="round"
            />
          </>
        ) : null}
        {/* Center pinched ribbon knot */}
        <rect
          x={175.5}
          y={36.5}
          width={9}
          height={11.5}
          rx={3}
          fill={palette.isLineArt ? '#FFFFFF' : palette.ribbonDark}
          stroke={palette.ribbonDark}
          strokeWidth={palette.isLineArt ? 1.25 : 0.75}
        />
        <line
          x1={178}
          y1={39}
          x2={178}
          y2={45.5}
          stroke={palette.ribbonLight}
          strokeWidth={palette.isLineArt ? 0.7 : 1}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function FestiveGarland({ palette }: { palette: InvitationVectorPalette }) {
  const pineBranches: PineBranchSpec[] = [
    // Far bottom-left sweeping bough
    { x0: 96, y0: 448, cx: 48, cy: 416, x1: 15, y1: 356, needles: 22, needleLen: 14, spreadAngle: 0.62 },
    // Lower-left horizontal anchor bough beneath gingerbread house
    { x0: 146, y0: 462, cx: 112, cy: 466, x1: 68, y1: 484, needles: 18, needleLen: 14, spreadAngle: 0.58 },
    // Bottom-center sweeping bough left-to-right under house & roses
    { x0: 110, y0: 460, cx: 170, cy: 468, x1: 232, y1: 454, needles: 24, needleLen: 13.5, spreadAngle: 0.56 },
    // Lower-center drooping evergreen tail
    { x0: 196, y0: 460, cx: 172, cy: 472, x1: 148, y1: 482, needles: 14, needleLen: 12, spreadAngle: 0.58 },
    // Tall right-side rising evergreen bough
    { x0: 274, y0: 432, cx: 312, cy: 368, x1: 332, y1: 292, needles: 26, needleLen: 14.5, spreadAngle: 0.6 },
    // Mid-right evergreen flare
    { x0: 280, y0: 438, cx: 318, cy: 400, x1: 344, y1: 344, needles: 20, needleLen: 13, spreadAngle: 0.62 },
    // Secondary right-inner pine sprig rising beside roses
    { x0: 260, y0: 422, cx: 278, cy: 376, x1: 284, y1: 334, needles: 18, needleLen: 12.5, spreadAngle: 0.58 },
    // Left inner pine sprig behind gingerbread house
    { x0: 102, y0: 434, cx: 92, cy: 404, x1: 86, y1: 374, needles: 14, needleLen: 11.5, spreadAngle: 0.56 },
  ];

  // Left vertical rising berry sprig matching the reference card
  const leftBerryCoords = [
    { x: 52, y: 314, r: 3.1 },
    { x: 58, y: 323, r: 3.3 },
    { x: 47, y: 331, r: 3.0 },
    { x: 63, y: 337, r: 3.4 },
    { x: 55, y: 346, r: 3.5 },
    { x: 44, y: 354, r: 3.1 },
    { x: 61, y: 360, r: 3.4 },
    { x: 52, y: 371, r: 3.2 },
    { x: 66, y: 378, r: 3.3 },
    { x: 58, y: 390, r: 3.5 },
    // Lower-left nestled berry cluster
    { x: 80, y: 416, r: 3.4 },
    { x: 87, y: 421, r: 3.6 },
    { x: 76, y: 425, r: 3.2 },
    { x: 84, y: 430, r: 3.3 },
    { x: 92, y: 427, r: 2.9 },
  ];

  // Right arching berry sprig + tucked berries near roses
  const rightBerryCoords = [
    { x: 300, y: 418, r: 3.1 },
    { x: 310, y: 409, r: 3.4 },
    { x: 320, y: 401, r: 3.3 },
    { x: 315, y: 417, r: 3.0 },
    { x: 330, y: 393, r: 3.5 },
    { x: 339, y: 386, r: 3.2 },
    { x: 346, y: 378, r: 2.9 },
    { x: 333, y: 403, r: 3.0 },
    // Berry cluster tucked between roses & holly
    { x: 268, y: 419, r: 3.5 },
    { x: 276, y: 423, r: 3.6 },
    { x: 271, y: 430, r: 3.3 },
    { x: 282, y: 417, r: 3.1 },
    { x: 262, y: 426, r: 3.0 },
  ];

  return (
    <g>
      {/* Back layer: evergreen pine boughs */}
      {pineBranches.map((spec, idx) => (
        <PineBranch key={idx} spec={spec} palette={palette} />
      ))}

      {/* Rising left berry twig */}
      <path
        d="M 65 412 C 62 384 56 350 53 308"
        fill="none"
        stroke={palette.stemColor}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <path
        d="M 60 370 Q 49 360 44 354 M 58 345 Q 64 339 63 337 M 55 328 Q 48 330 47 331"
        fill="none"
        stroke={palette.stemColor}
        strokeWidth={0.85}
        strokeLinecap="round"
      />

      {/* Arching right berry twig */}
      <path
        d="M 284 430 C 306 416 328 398 348 375"
        fill="none"
        stroke={palette.stemColor}
        strokeWidth={1.1}
        strokeLinecap="round"
      />

      {/* Left & Right Holly Leaves */}
      <HollyLeaf x={64} y={422} rotate={-155} scale={1.15} palette={palette} />
      <HollyLeaf x={78} y={432} rotate={-122} scale={1.0} palette={palette} />
      <HollyLeaf x={66} y={434} rotate={152} scale={1.08} palette={palette} />
      <HollyLeaf x={92} y={426} rotate={-75} scale={0.95} palette={palette} />

      <HollyLeaf x={244} y={396} rotate={-105} scale={1.12} palette={palette} />
      <HollyLeaf x={256} y={406} rotate={-52} scale={1.05} palette={palette} />
      <HollyLeaf x={282} y={418} rotate={-28} scale={1.22} palette={palette} />
      <HollyLeaf x={286} y={436} rotate={18} scale={1.12} palette={palette} />
      <HollyLeaf x={274} y={448} rotate={52} scale={1.18} palette={palette} />
      <HollyLeaf x={302} y={388} rotate={-62} scale={1.05} palette={palette} />

      {/* Winter Berry Clusters */}
      <BerryCluster berries={leftBerryCoords} palette={palette} />
      <BerryCluster berries={rightBerryCoords} palette={palette} />

      {/* Center-Left Gingerbread House */}
      <GingerbreadHouse palette={palette} />

      {/* Right Trio of Layered Crimson Holiday Roses */}
      <HolidayRose cx={242} cy={406} scale={0.66} rotate={18} palette={palette} />
      <HolidayRose cx={214} cy={425} scale={0.98} rotate={-12} palette={palette} />
      <HolidayRose cx={246} cy={453} scale={1.12} rotate={26} palette={palette} />
    </g>
  );
}

function InvitationCard({
  content,
  palette,
  showCardBackground,
}: {
  content: InvitationContent;
  palette: InvitationVectorPalette;
  showCardBackground: boolean;
}) {
  const cx = CARD_W / 2;

  const introText = content.introLine.trim();
  const title1 = content.titleLine1.trim().toUpperCase();
  const title2 = content.titleLine2.trim().toUpperCase();
  const hasTitle2 = title2.length > 0;

  const scheduleLines = [
    content.dateLine.trim(),
    content.timeLine.trim(),
    content.venueLine.trim(),
  ].filter(Boolean);

  const rsvpLines = [
    content.hostName.trim(),
    content.addressLine1.trim(),
    content.addressLine2.trim(),
    content.rsvpPrompt.trim(),
    content.phone.trim(),
    content.email.trim(),
  ].filter(Boolean);

  // Adaptive sizing so custom user text never touches the sinuous ribbon frame (safe inner text width ~244pt)
  const introSize = fitFontSize(introText, 16.5, 10.5, 240, 0.45, 0.4);
  const title1Size = fitFontSize(title1, 35, 19, 244, 0.68, 4.0);
  const title2Size = fitFontSize(title2, 35, 19, 244, 0.68, 4.0);
  const unifiedTitleSize = hasTitle2 ? Math.min(title1Size, title2Size) : title1Size;
  const titleTracking = unifiedTitleSize >= 28 ? 4.2 : 2.6;

  // Vertical rhythm tuned to match the reference card & keep generous clearance above the garland
  const introY = 116;
  const title1Y = hasTitle2 ? 158 : 172;
  const title2Y = 196;
  const scheduleStartY = hasTitle2 ? 228 : 216;
  const scheduleGap = 19.5;
  const dividerY =
    scheduleLines.length > 0
      ? scheduleStartY + (scheduleLines.length - 1) * scheduleGap + 21
      : 256;
  const rsvpStartY = dividerY + 21;
  const rsvpGap = 12.6;

  return (
    <g>
      {/* Card backdrop (used in 2-up 5x7 mode where the outer sheet is white) */}
      {showCardBackground ? (
        <rect x={0} y={0} width={CARD_W} height={CARD_H} fill={palette.cardFill} />
      ) : null}

      {/* Wavy Ribbon Frame & Top Center Bow */}
      <RibbonFrameAndBow palette={palette} />

      {/* Bottom Evergreen Pine, Holly, Berries, Gingerbread House & Roses */}
      <FestiveGarland palette={palette} />

      {/* Centered Editorial Serif Typography */}
      {introText ? (
        <text
          x={cx}
          y={introY}
          fill={palette.inkSoft}
          fontFamily={SERIF_FONT}
          fontSize={introSize}
          fontStyle="italic"
          fontWeight={400}
          letterSpacing={0.45}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {introText}
        </text>
      ) : null}

      {title1 ? (
        <text
          x={cx}
          y={title1Y}
          fill={palette.inkPrimary}
          fontFamily={SERIF_FONT}
          fontSize={unifiedTitleSize}
          fontStyle="italic"
          fontWeight={400}
          letterSpacing={titleTracking}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {title1}
        </text>
      ) : null}

      {hasTitle2 ? (
        <text
          x={cx}
          y={title2Y}
          fill={palette.inkPrimary}
          fontFamily={SERIF_FONT}
          fontSize={unifiedTitleSize}
          fontStyle="italic"
          fontWeight={400}
          letterSpacing={titleTracking}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {title2}
        </text>
      ) : null}

      {/* Date / Time / Venue lines */}
      {scheduleLines.map((line, index) => {
        const lineSize = fitFontSize(line, 15.2, 10.5, 240, 0.45, 0.25);
        return (
          <text
            key={`sched-${index}`}
            x={cx}
            y={scheduleStartY + index * scheduleGap}
            fill={palette.inkPrimary}
            fontFamily={SERIF_FONT}
            fontSize={lineSize}
            fontStyle="italic"
            fontWeight={400}
            letterSpacing={0.25}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        );
      })}

      {/* Minimalist short horizontal rule */}
      {rsvpLines.length > 0 ? (
        <line
          x1={cx - 17}
          y1={dividerY}
          x2={cx + 17}
          y2={dividerY}
          stroke={palette.dividerColor}
          strokeWidth={1.35}
          strokeLinecap="round"
        />
      ) : null}

      {/* Host, Address & RSVP lines */}
      {rsvpLines.map((line, index) => {
        const lineSize = fitFontSize(line, 10.4, 8.2, 236, 0.46, 0.15);
        return (
          <text
            key={`rsvp-${index}`}
            x={cx}
            y={rsvpStartY + index * rsvpGap}
            fill={palette.inkSecondary}
            fontFamily={SERIF_FONT}
            fontSize={lineSize}
            fontStyle="italic"
            fontWeight={400}
            letterSpacing={0.18}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        );
      })}
    </g>
  );
}

function TwoUpCropMarks({
  x,
  topY,
  bottomY,
  w,
  h,
  gap,
}: {
  x: number;
  topY: number;
  bottomY: number;
  w: number;
  h: number;
  gap: number;
}) {
  const offset = 4;
  const len = 11;
  const color = '#94A3B8';
  const totalBottom = bottomY + h;

  return (
    <g stroke={color} strokeWidth={0.6} strokeLinecap="square" fill="none">
      {/* Subtle dashed trim outlines */}
      <rect
        x={x}
        y={topY}
        width={w}
        height={h}
        stroke="#CBD5E1"
        strokeWidth={0.55}
        strokeDasharray="4 4"
      />
      <rect
        x={x}
        y={bottomY}
        width={w}
        height={h}
        stroke="#CBD5E1"
        strokeWidth={0.55}
        strokeDasharray="4 4"
      />

      {/* Outer Top-Left & Top-Right corner marks */}
      <line x1={x - offset - len} y1={topY} x2={x - offset} y2={topY} />
      <line x1={x} y1={topY - offset - len} x2={x} y2={topY - offset} />
      <line x1={x + w + offset} y1={topY} x2={x + w + offset + len} y2={topY} />
      <line x1={x + w} y1={topY - offset - len} x2={x + w} y2={topY - offset} />

      {/* Center cut marks (shared single cut on Letter; separate top/bottom edge marks on A4 gutter) */}
      <line x1={x - offset - len} y1={topY + h} x2={x - offset} y2={topY + h} />
      <line x1={x + w + offset} y1={topY + h} x2={x + w + offset + len} y2={topY + h} />
      {gap > 0 ? (
        <>
          <line x1={x - offset - len} y1={bottomY} x2={x - offset} y2={bottomY} />
          <line x1={x + w + offset} y1={bottomY} x2={x + w + offset + len} y2={bottomY} />
        </>
      ) : null}

      {/* Outer Bottom-Left & Bottom-Right corner marks */}
      <line x1={x - offset - len} y1={totalBottom} x2={x - offset} y2={totalBottom} />
      <line x1={x} y1={totalBottom + offset} x2={x} y2={totalBottom + offset + len} />
      <line x1={x + w + offset} y1={totalBottom} x2={x + w + offset + len} y2={totalBottom} />
      <line x1={x + w} y1={totalBottom + offset} x2={x + w} y2={totalBottom + offset + len} />
    </g>
  );
}

export interface InvitationCanvasProps {
  content: InvitationContent;
  paper: PaperConfig;
  layoutMode: InvitationLayoutMode;
  showCropMarks: boolean;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function InvitationCanvas({
  content,
  paper,
  layoutMode,
  showCropMarks,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: InvitationCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Full-page (1-Up) scale centered inside 36pt safe margin
  const safeW = widthPt - marginPt * 2;
  const safeH = heightPt - marginPt * 2 - (showFreeWatermark ? 14 : 0);
  const fullScale = Math.min(safeW / CARD_W, safeH / CARD_H);
  const scaledW = CARD_W * fullScale;
  const scaledH = CARD_H * fullScale;
  const fullOffsetX = Number(((widthPt - scaledW) / 2).toFixed(2));
  const fullOffsetY = Number((marginPt + (safeH - scaledH) / 2).toFixed(2));

  // 2-Up 5x7 in imposition: two exact 360x504pt cards rotated -90° -> 504x360pt slots stacked top & bottom
  const slotW = CARD_H; // 504 pt (7 in)
  const slotH = CARD_W; // 360 pt (5 in)
  const twoUpX = Number(((widthPt - slotW) / 2).toFixed(2));
  const twoUpGap = paper.id === 'a4' ? 16 : 0;
  const twoUpTopY = Number(((heightPt - (slotH * 2 + twoUpGap)) / 2).toFixed(2));
  const twoUpBottomY = Number((twoUpTopY + slotH + twoUpGap).toFixed(2));

  const titleSummary =
    [content.titleLine1.trim(), content.titleLine2.trim()].filter(Boolean).join(' ') ||
    'Christmas Invitation';
  const layoutSummary = layoutMode === 'two-up-5x7' ? '2-Up 5×7 Cards' : 'Full-Page Card';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${titleSummary} — ${layoutSummary} (${paper.shortLabel})`}
      >
        {/* Sheet background */}
        <rect
          x={0}
          y={0}
          width={widthPt}
          height={heightPt}
          fill={layoutMode === 'two-up-5x7' ? '#FFFFFF' : palette.pageFill}
        />

        {layoutMode === 'full-page' ? (
          <g transform={`translate(${fullOffsetX}, ${fullOffsetY}) scale(${fullScale.toFixed(5)})`}>
            <InvitationCard content={content} palette={palette} showCardBackground={false} />
          </g>
        ) : (
          <g>
            {/* Top 5×7 Card (exact 360×504 pt rotated -90° into 504×360 pt slot) */}
            <g transform={`translate(${twoUpX}, ${twoUpTopY + slotH}) rotate(-90)`}>
              <InvitationCard content={content} palette={palette} showCardBackground={true} />
            </g>

            {/* Bottom 5×7 Card (exact 360×504 pt rotated -90° into 504×360 pt slot) */}
            <g transform={`translate(${twoUpX}, ${twoUpBottomY + slotH}) rotate(-90)`}>
              <InvitationCard content={content} palette={palette} showCardBackground={true} />
            </g>

            {/* Optional Printer Trim & Corner Crop Marks */}
            {showCropMarks ? (
              <TwoUpCropMarks
                x={twoUpX}
                topY={twoUpTopY}
                bottomY={twoUpBottomY}
                w={slotW}
                h={slotH}
                gap={twoUpGap}
              />
            ) : null}
          </g>
        )}

        {/* Conditional Free-Tier Centered Footer Watermark (NEVER rendered on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={layoutMode === 'two-up-5x7' ? heightPt - 14 : heightPt - marginPt + 4}
            fill={palette.watermarkFill}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
