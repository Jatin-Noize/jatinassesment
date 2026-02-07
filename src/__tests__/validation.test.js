import { validatePhoneNumber, mockLogin } from '../utils/validation';

describe('Validation Utils', () => {
  describe('validatePhoneNumber', () => {
    test('returns error for empty phone number', () => {
      const result = validatePhoneNumber('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Phone number is required');
    });

    test('returns error for invalid format', () => {
      const result = validatePhoneNumber('123456789');
      expect(result.isValid).toBe(false);
    });

    test('returns valid for correct format', () => {
      const result = validatePhoneNumber('+254712345678');
      expect(result.isValid).toBe(true);
      expect(result.error).toBe('');
    });
  });

  describe('mockLogin', () => {
    test('returns true for valid demo phone', () => {
      expect(mockLogin('+254712345678')).toBe(true);
    });

    test('returns false for other phones', () => {
      expect(mockLogin('+254999999999')).toBe(false);
    });
  });
});