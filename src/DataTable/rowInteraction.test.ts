import { StyleSheet } from 'react-native';

import { rowInteractionStyle, webFocused, type RowInteractionTokens } from './rowInteraction';

const tokens: RowInteractionTokens = { brand: '#0f766e' };

describe('rowInteractionStyle', () => {
  it('with an idle row, sets only the pointer cursor', () => {
    const focused = false;

    const style = StyleSheet.flatten(rowInteractionStyle(focused, tokens));

    expect(style).toEqual({ cursor: 'pointer' });
  });

  it('with a focused row, draws a solid 2px ring in the brand colour', () => {
    const focused = true;

    const style = StyleSheet.flatten(rowInteractionStyle(focused, tokens));

    expect(style).toEqual(expect.objectContaining({ outlineStyle: 'solid', outlineWidth: 2, outlineColor: '#0f766e' }));
  });
});

describe('webFocused', () => {
  it('with a web Pressable state that is focused, returns true', () => {
    const state = { pressed: false, focused: true };

    const focused = webFocused(state);

    expect(focused).toBe(true);
  });

  it('with a native Pressable state, returns false', () => {
    const state = { pressed: true };

    const focused = webFocused(state);

    expect(focused).toBe(false);
  });
});
