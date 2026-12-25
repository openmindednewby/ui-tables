import React from 'react';
import { Pressable, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { spaceKeyProps } from '../utils/spaceKeyProps';
import { chipTone } from './chipTone';
import { QUEUE_SEGMENT_RADIUS, queueStyles as q } from './queueStyles';
import { useChipWash } from './useChipWash';

export interface QueueSegment {
  key: string;
  label: string;
  count?: string;
}

export interface QueueSegmentButtonProps {
  segment: QueueSegment;
  picked: boolean;
  onPress: () => void;
  hint: string;
  testID: string;
}

/** One queue in the segmented control: a 28 px segment in a 44 px tap box, the picked one tinted and underlined in the brand. */
export function QueueSegmentButton({ segment, picked, onPress, hint, testID }: QueueSegmentButtonProps): React.ReactElement {
  const { theme } = useUi();
  const wash = useChipWash(QUEUE_SEGMENT_RADIUS);
  const pickedLook = picked ? { backgroundColor: chipTone(theme, true).backgroundColor, borderBottomColor: theme.palette.primary['500'] } : undefined;
  const count = segment.count ?? '';
  return (
    <Pressable
      {...spaceKeyProps(onPress)}
      {...wash.handlers}
      accessibilityHint={hint}
      accessibilityLabel={count === '' ? segment.label : `${segment.label} ${count}`}
      accessibilityRole="radio"
      accessibilityState={{ checked: picked }}
      aria-checked={picked}
      onPress={onPress}
      style={q.hit}
      testID={testID}
    >
      <View style={[q.seg, pickedLook]} testID={`${testID}-seg`}>
        {wash.layer}
        <Text numberOfLines={1} style={[q.label, { color: theme.colors.text }]}>{segment.label}</Text>
        {count !== '' && <Text numberOfLines={1} style={[q.count, { color: theme.colors.textSecondary }]}>{count}</Text>}
      </View>
    </Pressable>
  );
}
