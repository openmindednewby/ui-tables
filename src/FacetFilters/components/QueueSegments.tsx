import React from 'react';
import { View } from 'react-native';

import { controlBorderOf } from '@dloizides/design-tokens';
import { useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import { QueueSegmentButton, type QueueSegment } from './QueueSegmentButton';
import { queueStyles as q } from './queueStyles';

export { QUEUE_SEGMENT_PX } from './queueStyles';

export interface QueueSegmentsProps {
  label: string;
  hint: string;
  segments: readonly QueueSegment[];
  selected: string;
  onSelect: (key: string) => void;
  offKey?: string;
  testIDPrefix?: string;
}

/** The work queues as one segmented radio group; pressing the picked queue selects `offKey` when given, so a second click clears it. */
export function QueueSegments({ label, hint, segments, selected, onSelect, offKey, testIDPrefix }: QueueSegmentsProps): React.ReactElement {
  const { theme } = useUi();
  const ids = facetTestIds(testIDPrefix);
  return (
    <View accessibilityLabel={label} accessibilityRole="radiogroup" style={q.group} testID={ids.queues}>
      <View aria-hidden pointerEvents="none" style={[q.frame, { borderColor: controlBorderOf(theme), backgroundColor: theme.colors.surface }]} />
      {segments.map((segment) => {
        const picked = segment.key === selected;
        return (
          <QueueSegmentButton
            hint={hint}
            key={segment.key}
            onPress={() => onSelect(picked && offKey !== undefined ? offKey : segment.key)}
            picked={picked}
            segment={segment}
            testID={ids.queue(segment.key)}
          />
        );
      })}
    </View>
  );
}
