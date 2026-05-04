
export function add(a: number, b: number): number {
    return a + b;
}

export function isPrime(n: number): boolean {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

export function reverseString(str: string): string {
    return str.split('').reverse().join('');
}


export function getCharactersCount(str: string): Record<string, number> {
    return str.split('').reduce<Record<string, number>>((acc, char) => {
        acc[char] = (acc[char] ?? 0) + 1;
        return acc;
    }, {});
}


export function formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}


export function validatePassword(password: string): boolean {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+\[\]{};':"\\|,.<>/?`~]).{8,}$/;
    return regex.test(password);
}


export function maskCardNumber(cardNumber: string): string {
    const digits = cardNumber.replace(/\D/g, '');
    const lastFour = digits.slice(-4);
    const masked = digits.slice(0, -4).replace(/\d/g, '*');
    const maskedDigits = masked + lastFour;


    let digitIndex = 0;
    return cardNumber
        .split('')
        .map((char) => {
            if (/\d/.test(char)) {
                return maskedDigits[digitIndex++];
            }
            return char;
        })
        .join('');
}


export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
    return arr.reduce<Record<string, T[]>>((acc, item) => {
        const groupKey = String(item[key]);
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(item);
        return acc;
    }, {});
}


export function deepEqual(obj1: unknown, obj2: unknown): boolean {
    if (obj1 === obj2) return true;

    if (obj1 === null || obj2 === null) return false;
    if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false;

    if (Array.isArray(obj1) !== Array.isArray(obj2)) return false;

    const keys1 = Object.keys(obj1 as object);
    const keys2 = Object.keys(obj2 as object);

    if (keys1.length !== keys2.length) return false;

    return keys1.every((key) =>
        deepEqual(
            (obj1 as Record<string, unknown>)[key],
            (obj2 as Record<string, unknown>)[key]
        )
    );
}
