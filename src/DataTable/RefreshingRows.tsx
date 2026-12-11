import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';
import { useReducedMotion } from '@dloizides/ui-motion';

import { TABLE_I18N } from './constants';
import { REFRESH_BAR_FRACTION, REFRESH_SHOW_DELAY_MS, refreshDimOpacity, useDelayedFlag } from './refreshState';

const BAR_HEIGHT = 3;
const SWEEP_MS = 1100;

const s = StyleSheet.create({
  frame: { position: 'relative' },
  track: { height: BAR_HEIGHT, left: 0, overflow: 'hidden', position: 'absolute', right: 0, top: 0, zIndex: 1 },
  fill: { height: BAR_HEIGHT },
});

export interface RefreshingRowsProps {
  refreshing: boolean;
  children: React.ReactNode;
  loadingLabel?: string;
  showDelayMs?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const SweepFill = ({ color, width, still }: { color: string; width: number; still: boolean }): React.ReactElement => {
  const [anim] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (still) return undefined;
    const loop = Animated.loop(Animated.timing(anim, { toValue: 1, duration: SWEEP_MS, useNativeDriver: false }));
    loop.start();
    return () => loop.stop();
  }, [anim, still]);
  if (still) return <View style={[s.fill, { backgroundColor: color, width: '100%' }]} />;
  const barWidth = width * REFRESH_BAR_FRACTION;
  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [-barWidth, width] });
  return <Animated.View style={[s.fill, { backgroundColor: color, width: barWidth, transform: [{ translateX }] }]} />;
};

/** Keeps the shown rows in place while a new page loads: dims them and runs a thin bar along the top, with no layout shift. */
export function RefreshingRows({ refreshing, children, loadingLabel, showDelayMs = REFRESH_SHOW_DELAY_MS, style, testID = 'table-refreshing' }: RefreshingRowsProps): React.ReactElement {
  const { theme, t } = useUi();
  const still = useReducedMotion();
  const shown = useDelayedFlag(refreshing, showDelayMs);
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent): void => setWidth(e.nativeEvent.layout.width);
  return (
    <View aria-busy={refreshing} style={[s.frame, style]} testID={testID} onLayout={onLayout} {...{ dataSet: { refreshing: String(shown) } }}>
      {shown ? (
        <View accessibilityLabel={loadingLabel ?? t(TABLE_I18N.loading)} accessibilityLiveRegion="polite" accessibilityRole="progressbar" pointerEvents="none" style={s.track} testID={`${testID}-bar`}>
          <SweepFill color={theme.palette.primary['500']} still={still} width={width} />
        </View>
      ) : null}
      <View style={{ opacity: refreshDimOpacity(shown) }} testID={`${testID}-rows`}>{children}</View>
    </View>
  );
}
