import { timingSafeEqual } from 'crypto';

/**
 * Constant-time string comparison to prevent timing attacks.
 */
export function secureCompare(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);

    if (bufA.length !== bufB.length) {
        return false;
    }

    return timingSafeEqual(bufA, bufB);
}

/**
 * Validates that a PIN contains only digits and has correct length.
 */
export function validatePinFormat(pin: string, length = 4): boolean {
    const regex = new RegExp(`^\\d{${length}}$`);
    return regex.test(pin);
}
