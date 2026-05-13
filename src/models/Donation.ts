import mongoose, { Schema, Document } from 'mongoose';

export interface IDonation extends Document {
  clothingType: string;
  size: string;
  condition: string;
  location: string;
  description: string;
  image: string;
  userId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

const DonationSchema: Schema = new Schema({
  clothingType: { type: String, required: true },
  size: { type: String, required: true },
  condition: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=400&h=500&auto=format&fit=crop' },
  userId: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'pending' 
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Donation || mongoose.model<IDonation>('Donation', DonationSchema);
