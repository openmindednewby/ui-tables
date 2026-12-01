import { joinMeta, scoreFraction, scoreText, siteView } from './cellParts';

describe('joinMeta', () => {
  it('with blank, null and padded parts, joins only the filled parts with the middle dot', () => {
    const parts = ['Person', null, '  ', undefined, ' Cyprus ', '1970'];

    const line = joinMeta(parts);

    expect(line).toBe('Person \u00b7 Cyprus \u00b7 1970');
  });

  it('with every part blank, returns an empty string', () => {
    const parts = ['', null, undefined];

    const line = joinMeta(parts);

    expect(line).toBe('');
  });

  it('with a custom separator, joins with it', () => {
    const parts = ['a', 'b'];

    const line = joinMeta(parts, ' / ');

    expect(line).toBe('a / b');
  });
});

describe('siteView', () => {
  it('with a web address, shows the site name without www and keeps the full address as the target', () => {
    const url = 'https://www.Example.org/people/42?x=1';

    const view = siteView(url);

    expect(view).toEqual({ text: 'example.org', url });
  });

  it('with a plain id, shows it as is with no target', () => {
    const id = 'REC-0042';

    const view = siteView(id);

    expect(view).toEqual({ text: 'REC-0042', url: '' });
  });

  it('with a script address, gives no target', () => {
    const value = 'javascript:alert(1)';

    const view = siteView(value);

    expect(view.url).toBe('');
  });

  it('with no value, shows an empty text', () => {
    const value = null;

    const view = siteView(value);

    expect(view).toEqual({ text: '', url: '' });
  });
});

describe('scoreFraction', () => {
  it('with a score inside the range, returns its share of max', () => {
    const score = 45;

    const fraction = scoreFraction(score, 90);

    expect(fraction).toBe(0.5);
  });

  it('with a score above max, clamps to one', () => {
    const score = 1.4;

    const fraction = scoreFraction(score, 1);

    expect(fraction).toBe(1);
  });

  it('with a negative score, clamps to zero', () => {
    const score = -0.2;

    const fraction = scoreFraction(score, 1);

    expect(fraction).toBe(0);
  });

  it('with no score or a zero max, returns zero', () => {
    const score = undefined;

    const fractions = [scoreFraction(score, 1), scoreFraction(0.5, 0)];

    expect(fractions).toEqual([0, 0]);
  });
});

describe('scoreText', () => {
  it('with a score, formats it with the given decimals', () => {
    const score = 0.876;

    const text = scoreText(score, 2, '-');

    expect(text).toBe('0.88');
  });

  it('with no score, returns the empty text', () => {
    const score = null;

    const text = scoreText(score, 2, '-');

    expect(text).toBe('-');
  });
});
