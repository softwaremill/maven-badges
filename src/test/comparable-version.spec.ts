import { strict as assert } from 'assert';
import { ComparableVersion } from '../version/comparable-version';

describe('unqualified Maven releases', () => {
  const compare = (left: string, right: string) =>
    new ComparableVersion(left).compareTo(new ComparableVersion(right));

  it('sorts a service pack after an unqualified release in either order', () => {
    assert.ok(compare('1.0', '1.0-SP1') < 0);
    assert.ok(compare('1.0-SP1', '1.0') > 0);
  });

  it('treats a final or GA qualifier like an unqualified release', () => {
    assert.equal(compare('1.0-final', '1.0'), 0);
    assert.equal(compare('1.0', '1.0-GA'), 0);
  });

  it('retains the order of release candidates and numeric versions', () => {
    assert.ok(compare('1.0-rc1', '1.0') < 0);
    assert.equal(compare('1.0', '1.0.0'), 0);
    assert.ok(compare('1.0', '1.0.1') < 0);
  });
});
