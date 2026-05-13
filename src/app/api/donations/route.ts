import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Donation from '@/models/Donation';
import { getServerSession } from "next-auth/next";

export async function GET() {
  try {
    await connectDB();
    const donations = await Donation.find({}).sort({ createdAt: -1 });
    return NextResponse.json(donations);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch donations' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession();
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    
    // Create new donation with userId from session
    const newDonation = await Donation.create({
      clothingType: body.clothingType,
      size: body.size,
      condition: body.condition,
      location: body.location,
      description: body.description,
      image: body.image || 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=400&h=500&auto=format&fit=crop',
      userId: (session.user as any).id || (session.user as any).email, // Fallback to email if id is not available
    });

    return NextResponse.json(newDonation, { status: 201 });
  } catch (error) {
    console.error('Error creating donation:', error);
    return NextResponse.json({ error: 'Failed to save donation' }, { status: 500 });
  }
}
