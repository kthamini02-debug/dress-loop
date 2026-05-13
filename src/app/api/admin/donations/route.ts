import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Donation from '@/models/Donation';
import { getServerSession } from "next-auth/next";

const ADMIN_EMAILS = [process.env.ADMIN_EMAIL || 'admin@dressloop.org'];

async function isAdmin() {
  const session = await getServerSession();
  return session?.user?.email && ADMIN_EMAILS.includes(session.user.email);
}

export async function GET() {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const donations = await Donation.find({}).sort({ createdAt: -1 });
    return NextResponse.json(donations);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch donations' }, { status: 500 });
  }
}
