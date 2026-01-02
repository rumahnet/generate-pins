import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie, verifyToken } from '@/lib/token';

export async function GET(req: NextRequest) {
    const token = await getSessionCookie();

    if (!token) {
        return NextResponse.json({ valid: false }, { status: 401 });
    }

    const payload = await verifyToken(token);

    if (payload) {
        return NextResponse.json({ valid: true });
    } else {
        return NextResponse.json({ valid: false }, { status: 401 });
    }
}
