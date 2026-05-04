import {
    add,
    isPrime,
    reverseString,
    getCharactersCount,
    formatDate,
    validatePassword,
    maskCardNumber,
    groupBy,
    deepEqual,
} from '../utils';


describe('add', () => {
    it('adds two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });

    it('adds a positive and a negative number', () => {
        expect(add(10, -4)).toBe(6);
    });

    it('adds two negative numbers', () => {
        expect(add(-3, -7)).toBe(-10);
    });

    it('returns the same number when adding zero', () => {
        expect(add(5, 0)).toBe(5);
    });

    it('handles floating-point numbers', () => {
        expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
});


describe('isPrime', () => {
    it('returns false for 0', () => expect(isPrime(0)).toBe(false));
    it('returns false for 1', () => expect(isPrime(1)).toBe(false));
    it('returns true for 2 (smallest prime)', () => expect(isPrime(2)).toBe(true));
    it('returns true for 3', () => expect(isPrime(3)).toBe(true));
    it('returns false for 4 (even composite)', () => expect(isPrime(4)).toBe(false));
    it('returns true for 7', () => expect(isPrime(7)).toBe(true));
    it('returns false for 9 (3×3)', () => expect(isPrime(9)).toBe(false));
    it('returns true for 13', () => expect(isPrime(13)).toBe(true));
    it('returns false for 25 (5×5)', () => expect(isPrime(25)).toBe(false));
    it('returns true for 97', () => expect(isPrime(97)).toBe(true));
    it('returns false for negative numbers', () => expect(isPrime(-7)).toBe(false));
});


describe('reverseString', () => {
    it('reverses a regular string', () => {
        expect(reverseString('hello')).toBe('olleh');
    });

    it('returns an empty string unchanged', () => {
        expect(reverseString('')).toBe('');
    });

    it('handles a single character', () => {
        expect(reverseString('a')).toBe('a');
    });

    it('handles a palindrome', () => {
        expect(reverseString('racecar')).toBe('racecar');
    });

    it('handles strings with spaces', () => {
        expect(reverseString('hello world')).toBe('dlrow olleh');
    });

    it('handles strings with special characters', () => {
        expect(reverseString('abc!@#')).toBe('#@!cba');
    });
});


describe('getCharactersCount', () => {
    it('counts characters in a simple string', () => {
        expect(getCharactersCount('hello')).toEqual({ h: 1, e: 1, l: 2, o: 1 });
    });

    it('returns an empty object for an empty string', () => {
        expect(getCharactersCount('')).toEqual({});
    });

    it('counts spaces as characters', () => {
        expect(getCharactersCount('a b')).toEqual({ a: 1, ' ': 1, b: 1 });
    });

    it('handles repeated characters', () => {
        expect(getCharactersCount('aaa')).toEqual({ a: 3 });
    });

    it('is case-sensitive', () => {
        expect(getCharactersCount('aA')).toEqual({ a: 1, A: 1 });
    });
});


describe('formatDate', () => {
    it('formats a date as YYYY-MM-DD', () => {
        expect(formatDate(new Date(2024, 0, 5))).toBe('2024-01-05');
    });

    it('pads single-digit month and day with zeros', () => {
        expect(formatDate(new Date(2023, 8, 3))).toBe('2023-09-03');
    });

    it('handles December (month 12)', () => {
        expect(formatDate(new Date(2022, 11, 31))).toBe('2022-12-31');
    });

    it('handles a leap year date', () => {
        expect(formatDate(new Date(2024, 1, 29))).toBe('2024-02-29');
    });
});


describe('validatePassword', () => {
    it('accepts a valid password', () => {
        expect(validatePassword('Secure@1')).toBe(true);
    });

    it('accepts a longer valid password', () => {
        expect(validatePassword('MyP@ssw0rd!')).toBe(true);
    });

    it('rejects a password shorter than 8 characters', () => {
        expect(validatePassword('Ab1!')).toBe(false);
    });

    it('rejects a password without an uppercase letter', () => {
        expect(validatePassword('secure@1')).toBe(false);
    });

    it('rejects a password without a digit', () => {
        expect(validatePassword('Secure@!')).toBe(false);
    });

    it('rejects a password without a special character', () => {
        expect(validatePassword('Secure12')).toBe(false);
    });

    it('rejects an empty string', () => {
        expect(validatePassword('')).toBe(false);
    });
});


describe('maskCardNumber', () => {
    it('masks all but the last 4 digits of a plain number string', () => {
        expect(maskCardNumber('1234567890123456')).toBe('************3456');
    });

    it('preserves spaces in a formatted card number', () => {
        expect(maskCardNumber('4111 1111 1111 1234')).toBe('**** **** **** 1234');
    });

    it('preserves dashes in a formatted card number', () => {
        expect(maskCardNumber('4111-1111-1111-1234')).toBe('****-****-****-1234');
    });

    it('handles a card number with only 4 digits', () => {
        expect(maskCardNumber('1234')).toBe('1234');
    });
});


describe('groupBy', () => {
    const people = [
        { name: 'Alice', department: 'Engineering' },
        { name: 'Bob', department: 'Marketing' },
        { name: 'Carol', department: 'Engineering' },
        { name: 'Dave', department: 'Marketing' },
        { name: 'Eve', department: 'HR' },
    ];

    it('groups items by a string key', () => {
        const result = groupBy(people, 'department');
        expect(result['Engineering']).toHaveLength(2);
        expect(result['Marketing']).toHaveLength(2);
        expect(result['HR']).toHaveLength(1);
    });

    it('preserves the original objects in each group', () => {
        const result = groupBy(people, 'department');
        expect(result['Engineering'][0].name).toBe('Alice');
        expect(result['Engineering'][1].name).toBe('Carol');
    });

    it('returns an empty object for an empty array', () => {
        expect(groupBy([], 'department')).toEqual({});
    });

    it('groups numbers by a numeric key', () => {
        const items = [{ val: 1 }, { val: 2 }, { val: 1 }];
        const result = groupBy(items, 'val');
        expect(result['1']).toHaveLength(2);
        expect(result['2']).toHaveLength(1);
    });
});


describe('deepEqual', () => {
    it('returns true for identical primitives', () => {
        expect(deepEqual(1, 1)).toBe(true);
        expect(deepEqual('hello', 'hello')).toBe(true);
        expect(deepEqual(true, true)).toBe(true);
    });

    it('returns false for different primitives', () => {
        expect(deepEqual(1, 2)).toBe(false);
        expect(deepEqual('a', 'b')).toBe(false);
    });

    it('returns true for deeply equal objects', () => {
        expect(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })).toBe(true);
    });

    it('returns false for objects with different values', () => {
        expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
    });

    it('returns false for objects with different keys', () => {
        expect(deepEqual({ a: 1 }, { b: 1 })).toBe(false);
    });

    it('returns false for objects with different key counts', () => {
        expect(deepEqual({ a: 1, b: 2 }, { a: 1 })).toBe(false);
    });

    it('returns true for deeply equal arrays', () => {
        expect(deepEqual([1, 2, [3, 4]], [1, 2, [3, 4]])).toBe(true);
    });

    it('returns false for arrays with different elements', () => {
        expect(deepEqual([1, 2, 3], [1, 2, 4])).toBe(false);
    });

    it('returns false when comparing an array to an object', () => {
        expect(deepEqual([1, 2], { 0: 1, 1: 2 })).toBe(false);
    });

    it('handles null values correctly', () => {
        expect(deepEqual(null, null)).toBe(true);
        expect(deepEqual(null, {})).toBe(false);
        expect(deepEqual({}, null)).toBe(false);
    });

    it('returns false when one side is a primitive and the other is an object', () => {
        expect(deepEqual(1, { a: 1 })).toBe(false);
    });

    it('handles nested arrays inside objects', () => {
        expect(deepEqual({ a: [1, 2] }, { a: [1, 2] })).toBe(true);
        expect(deepEqual({ a: [1, 2] }, { a: [1, 3] })).toBe(false);
    });
});
