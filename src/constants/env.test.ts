import { parseSlugList } from 'constants/env';

describe('parseSlugList', () => {
  it('parses comma-separated slugs', () => {
    expect(parseSlugList('a, b , ,c')).toEqual(['a', 'b', 'c']);
  });

  it('returns empty for missing values', () => {
    expect(parseSlugList()).toEqual([]);
    expect(parseSlugList('')).toEqual([]);
  });
});
