import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        android_pin_active: 2222,
        ios_pin_active: 3333
    });
}
