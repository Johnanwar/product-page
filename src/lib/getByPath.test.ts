import { getByPath } from 'lib/getByPath';

describe('getByPath', () => {
  const source = {
    user: {
      profile: {
        name: 'Ada',
      },
      age: 36,
    },
  };

  it('reads nested values', () => {
    expect(getByPath(source, 'user.profile.name')).toBe('Ada');
    expect(getByPath(source, 'user.age')).toBe(36);
  });

  it('returns undefined for missing paths', () => {
    expect(getByPath(source, 'user.profile.email')).toBeUndefined();
    expect(getByPath(source, 'missing.path')).toBeUndefined();
  });
});
