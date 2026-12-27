import {beforeEach, describe, expect, it} from 'vitest';

import type {DOMTokenList} from '../DOMTokenList.ts';
import {Window} from '../Window.ts';

describe('DOMTokenList.item()', () => {
  let classList: DOMTokenList;

  beforeEach(() => {
    const window = new Window();
    const element = window.document.createElement('div');
    element.className = 'one two three';
    classList = element.classList;
  });

  it('returns the token at a whole-number index', () => {
    expect(classList.item(0)).toBe('one');
    expect(classList.item(2)).toBe('three');
    expect(classList.item(3)).toBeNull();
  });

  it('converts fractional indices as Web IDL does for unsigned long', () => {
    expect(classList.item(1.5)).toBe('two');
    expect(classList.item(0.9)).toBe('one');
  });

  it('converts NaN and infinities to index 0', () => {
    expect(classList.item(Number.NaN)).toBe('one');
    expect(classList.item(Number.POSITIVE_INFINITY)).toBe('one');
    expect(classList.item(Number.NEGATIVE_INFINITY)).toBe('one');
  });

  it('wraps negative indices modulo 2^32, so they find no token', () => {
    expect(classList.item(-1)).toBeNull();
  });
});
