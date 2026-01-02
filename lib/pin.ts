import { secureCompare } from './security';

const ANDROID_PIN_LOCAL = process.env.ANDROID_PIN_LOCAL || '2222';
const IOS_PIN_LOCAL = process.env.IOS_PIN_LOCAL || '3333';

// In production, these should be hashed secrets, but for this refactor we use env vars as requested for "Local / Development"
// and will just use strict equality for now, but wrapped in secureCompare.

export async function verifyPin(platform: string, inputPin: string): Promise<boolean> {
    let validPin = '';

    if (platform === 'android') {
        validPin = ANDROID_PIN_LOCAL;
    } else if (platform === 'ios') {
        validPin = IOS_PIN_LOCAL;
    } else {
        return false;
    }

    // Ensure inputPin is a string
    if (typeof inputPin !== 'string') {
        return false;
    }

    // Use constant-time comparison
    return secureCompare(validPin, inputPin);
}
