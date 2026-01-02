import { NextRequest, NextResponse } from 'next/server';
import { verifyPin } from '@/lib/pin';
import { signToken, setSessionCookie } from '@/lib/token';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { platform, pin } = body;

        if (!platform || !pin) {
            return NextResponse.json({ error: 'Missing platform or pin' }, { status: 400 });
        }

        const isValid = await verifyPin(platform, pin);

        if (isValid) {
            // Create session token
            const token = await signToken({ platform });
            await setSessionCookie(token);

            return NextResponse.json({ success: true }, { status: 200 });
        } else {
            // Generic error
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
