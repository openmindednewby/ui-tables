import { type RefObject, useEffect, useRef } from 'react';
import { Platform, type View } from 'react-native';

interface TitledNode {
  setAttribute?: (name: string, value: string) => void;
}

/** On the web, shows the given text as the element's title (its native tooltip). */
export function useWebTitle(title: string): RefObject<View | null> {
  const ref = useRef<View | null>(null);
  useEffect(() => {
    const node = ref.current as unknown as TitledNode | null;
    if (Platform.OS === 'web' && node?.setAttribute !== undefined) node.setAttribute('title', title);
  }, [title]);
  return ref;
}
