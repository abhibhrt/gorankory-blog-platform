import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user.model';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    const existingUser = await User.findOne({ email });
    if (existingUser) return NextResponse.json({ error: "User exists" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashedPassword });

    return NextResponse.json({ success: true, userId: user._id });
  } catch (error) {
    return NextResponse.json({ error: "Signup error" }, { status: 500 });
  }
}