import { describe, expect, it } from 'vitest';
import { parseReconnect } from '../src/features/auth/credentials';

describe('access handed over a sign-out reload', () => {
  it('accepts only a username and a password of sane sizes', () => {
    expect(parseReconnect('{"username":" test004 ","password":"s3cret+1"}')).toEqual({ username: 'test004', password: 's3cret+1' });
    for (const bad of [null, '', 'x', '{}', '{"username":"a"}', '{"username":"","password":"b"}', '{"username":1,"password":"b"}',
      JSON.stringify({ username: 'a'.repeat(101), password: 'b' }), JSON.stringify({ username: 'a', password: 'b'.repeat(257) })]) {
      expect(parseReconnect(bad)).toBeNull();
    }
  });
});
