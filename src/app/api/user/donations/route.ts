import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Donation from '@/models/Donation';
import { getServerSession } from "next-auth/next";

export async function GET() {
  try {
    const session = await getServerSession();
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    const userId = (session.user as any).id || (session.user as any).email;
    const donations = await Donation.find({ userId }).sort({ createdAt: -1 });
    
    return NextResponse.json(donations);
  } catch (error) {
    console.error('Error fetching user donations:', error);
    return NextResponse.json({ error: 'Failed to fetch donations' }, { status: 500 });
  }
}
