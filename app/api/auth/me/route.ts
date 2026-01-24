import User from '@/models/user.model';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    try {
        const userId = request.headers.get('user-id');

        const user = await User.findById(userId).select('-password');

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, user });
        
    } catch (error) {
        return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }
}