import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Donation from '@/models/Donation';
import { getServerSession } from "next-auth/next";

// Simple admin check: You can add specific emails to this array
const ADMIN_EMAILS = [process.env.ADMIN_EMAIL || 'admin@dressloop.org'];

async function isAdmin() {
  const session = await getServerSession();
  return session?.user?.email && ADMIN_EMAILS.includes(session.user.email);
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { status } = await request.json();
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    await connectDB();
    const updatedDonation = await Donation.findByIdAndUpdate(
      params.id,
      { status },
      { new: true }
    );

    if (!updatedDonation) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    return NextResponse.json(updatedDonation);
  } catch (error) {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const deletedDonation = await Donation.findByIdAndDelete(params.id);

    if (!deletedDonation) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Donation deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Deletion failed' }, { status: 500 });
  }
}
