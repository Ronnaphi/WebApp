import { expect, test } from 'vitest'
import { cn } from './utils'

test('cn merges classes correctly', () => {
  const result = cn('bg-red-500', 'text-white', { 'p-4': true, 'm-2': false });
  expect(result).toBe('bg-red-500 text-white p-4');
});

test('cn handles conflicting classes correctly', () => {
  const result = cn('p-2', 'p-4');
  expect(result).toBe('p-4');
});

test('cn handles different types of inputs', () => {
    const result = cn('foo', true && 'bar', { baz: true });
    expect(result).toBe('foo bar baz');
});