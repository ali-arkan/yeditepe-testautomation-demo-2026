import { test, expect } from '@playwright/test';
import { finalGrade } from '../../src/grade';

test('weights the midterm 40% and the final 60%', () => {
  expect(finalGrade(50, 100)).toBe(80);
});

test('rejects a score outside 0-100', () => {
  expect(() => finalGrade(120, 80)).toThrow(RangeError);
});
