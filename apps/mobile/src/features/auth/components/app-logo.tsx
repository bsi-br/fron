import {
  APP_LOGO_CORNER,
  APP_LOGO_EYE_CENTERS,
  APP_LOGO_EYE_COLORS,
  APP_LOGO_EYE_SHAPE,
  APP_LOGO_SIZE,
} from "@bsibot/brand/app-logo-shape";
import { type ComponentProps, useId } from "react";
import { Pressable, View } from "react-native";
import Animated from "react-native-reanimated";
import Svg, { ClipPath, Defs, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { useCSSVariable } from "uniwind";

import { type AppLogoAnimation, useAppLogoMotion } from "@/features/auth/components/use-app-logo-motion";
import { useText } from "@/shared/lib/text";

export interface AppLogoProps {
  animation?: AppLogoAnimation;
  interactive?: boolean;
  size?: number;
}

const VIEWBOX_SIZE = APP_LOGO_SIZE;
const VIEWBOX = `0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`;
const EYE_CENTERS = APP_LOGO_EYE_CENTERS.full;
const EYE_CENTER_Y = EYE_CENTERS.left.y;
const LEFT_EYE_CENTER_X = EYE_CENTERS.left.x;
const RIGHT_EYE_CENTER_X = EYE_CENTERS.right.x;
const EYE_CORE = "M -4.5 6 C -5.5 -1 -3 -7 1.5 -7 C 5 -7 5.5 -1 4.5 4 C 3.8 6.5 -3.5 7 -4.5 6 Z";
const LETTER_B =
  "M 99 174 V 189 M 99 174 H 103.5 A 3.7 3.7 0 0 1 103.5 181.5 H 99 M 99 181.5 H 105 A 3.7 3.7 0 0 1 105 189 H 99";
const LETTER_S =
  "M 126 177 C 124.5 174 115.5 174 115.5 178 C 115.5 182.2 126 180.8 126 185.2 C 126 189.4 117 189.4 114.5 186.2";
const LETTER_I = "M 131 174 V 189";
const VISOR = { x: 61, y: 44, width: 118, height: 68, rx: 26 };

function resolveColor(value: string | number | undefined, fallback: string): string {
  return String(value ?? fallback);
}

function Gradient({ id, from, to, fromOpacity = 1, toOpacity = 1 }: GradientProps) {
  return (
    <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <Stop offset="0" stopColor={from} stopOpacity={fromOpacity} />
      <Stop offset="1" stopColor={to} stopOpacity={toOpacity} />
    </LinearGradient>
  );
}

interface GradientProps {
  id: string;
  from: string;
  to: string;
  fromOpacity?: number;
  toOpacity?: number;
}

export function AppLogo({ animation = "none", interactive = false, size = VIEWBOX_SIZE }: AppLogoProps) {
  const { t } = useText();
  const ids = useId().replace(/\W/g, "");
  const backgroundColor = resolveColor(useCSSVariable("--bsibot-logo-production"), "#84adde");
  const eyeColor = APP_LOGO_EYE_COLORS.production;
  const { handlePressIn, leftEyeAnimatedStyle, rightEyeAnimatedStyle } = useAppLogoMotion({ animation, size });
  const eyeLayerStyle = {
    height: size,
    left: 0,
    position: "absolute" as const,
    top: 0,
    width: size,
  };
  const eye = (centerX: number, animatedStyle: ComponentProps<typeof Animated.View>["style"]) => (
    <Animated.View
      pointerEvents="none"
      style={[
        eyeLayerStyle,
        { transformOrigin: [(centerX * size) / VIEWBOX_SIZE, (EYE_CENTER_Y * size) / VIEWBOX_SIZE, 0] },
        animatedStyle,
      ]}
    >
      <Svg width={size} height={size} viewBox={VIEWBOX}>
        <Defs>
          <ClipPath id={`${ids}visor`}>
            <Rect {...VISOR} />
          </ClipPath>
        </Defs>
        <G clipPath={`url(#${ids}visor)`}>
          <G transform={`translate(${centerX} ${EYE_CENTER_Y})`}>
            <Path d={APP_LOGO_EYE_SHAPE} fill={eyeColor} stroke={eyeColor} strokeOpacity={0.35} strokeWidth={4} />
            <Path d={EYE_CORE} fill="#fff" fillOpacity={0.55} />
          </G>
        </G>
      </Svg>
    </Animated.View>
  );

  const logo = (
    <View
      style={{ height: size, width: size }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={size} height={size} viewBox={VIEWBOX}>
        <Defs>
          <Gradient id={`${ids}shade`} from="#fff" to="#000" fromOpacity={0.16} toOpacity={0.14} />
          <Gradient id={`${ids}head`} from="#fff" to="#d3d9e4" />
          <Gradient id={`${ids}ear`} from="#c3cad7" to="#97a1b3" />
          <Gradient id={`${ids}visor`} from="#202b4a" to="#080e1c" />
          <Gradient id={`${ids}body`} from="#eef1f6" to="#c3cad7" />
          <Gradient id={`${ids}neck`} from="#aab3c3" to="#c9d0dc" />
          <Gradient id={`${ids}plate`} from="#1b2540" to="#0b1122" />
        </Defs>
        <Rect
          width={VIEWBOX_SIZE}
          height={VIEWBOX_SIZE}
          rx={APP_LOGO_CORNER}
          ry={APP_LOGO_CORNER}
          fill={backgroundColor}
        />
        <Rect
          width={VIEWBOX_SIZE}
          height={VIEWBOX_SIZE}
          rx={APP_LOGO_CORNER}
          ry={APP_LOGO_CORNER}
          fill={`url(#${ids}shade)`}
        />
        <Path
          d="M 56 206 C 56 170 82 148 120 148 C 158 148 184 170 184 206 Z"
          fill={`url(#${ids}body)`}
          stroke="#000"
          strokeOpacity={0.16}
          strokeWidth={1.2}
        />
        <Rect x={97} y={134} width={46} height={18} rx={7} fill={`url(#${ids}neck)`} />
        <Rect x={42} y={68} width={16} height={36} rx={8} fill={`url(#${ids}ear)`} />
        <Rect x={182} y={68} width={16} height={36} rx={8} fill={`url(#${ids}ear)`} />
        <Rect
          x={50}
          y={34}
          width={140}
          height={102}
          rx={38}
          fill={`url(#${ids}head)`}
          stroke="#000"
          strokeOpacity={0.16}
          strokeWidth={1.2}
        />
        <Rect x={86} y={168} width={68} height={28} rx={11} fill={`url(#${ids}plate)`} />
        <G
          transform="translate(4.9 0)"
          fill="none"
          stroke={eyeColor}
          strokeWidth={3.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path d={LETTER_B} />
          <Path d={LETTER_S} />
          <Path d={LETTER_I} />
        </G>
        <Rect {...VISOR} fill={`url(#${ids}visor)`} />
        <Path d="M 70 62 C 76 50 104 47 120 47 C 100 52 82 58 70 72 Z" fill="#fff" fillOpacity={0.13} />
      </Svg>

      {eye(LEFT_EYE_CENTER_X, leftEyeAnimatedStyle)}

      {eye(RIGHT_EYE_CENTER_X, rightEyeAnimatedStyle)}
    </View>
  );

  if (!interactive) return logo;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("mobile.auth.logo.animate")}
      accessibilityHint={t("mobile.auth.logo.animateHint")}
      onPressIn={handlePressIn}
      pressRetentionOffset={12}
    >
      {logo}
    </Pressable>
  );
}
