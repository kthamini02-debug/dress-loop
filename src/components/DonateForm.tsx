'use client';

import { useState } from 'react';

export default function DonateForm() {
  const [formData, setFormData] = useState({
    clothingType: '',
    size: '',
    condition: '',
    location: '',
    description: '',
    image: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.clothingType) newErrors.clothingType = 'Please select a clothing type';
    if (!formData.size) newErrors.size = 'Please select a size';
    if (!formData.condition) newErrors.condition = 'Please select the condition';
    if (!formData.location) newErrors.location = 'Please enter your location';
    if (formData.description.length < 10) newErrors.description = 'Description must be at least 10 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show preview immediately
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to Cloudinary via our API
    setIsUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadData,
      });

      if (!response.ok) throw new Error('Upload failed');
      
      const data = await response.json();
      setFormData(prev => ({ ...prev, image: data.url }));
    } catch (err) {
      alert('Failed to upload image. Please try again.');
      setImagePreview(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit donation');
      }

      setIsSuccess(true);
      setFormData({
        clothingType: '',
        size: '',
        condition: '',
        location: '',
        description: '',
        image: '',
      });
      setImagePreview(null);
    } catch (err) {
      alert('Failed to submit donation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-emerald-900 mb-2">Thank you for your donation!</h3>
        <p className="text-emerald-700 mb-6">Your request has been submitted. We'll match you with someone in need soon.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-all"
        >
          Donate Another Item
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl shadow-emerald-600/5">
      <div className="space-y-6">
        {/* Clothing Type */}
        <div>
          <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Clothing Type</label>
          <select
            name="clothingType"
            value={formData.clothingType}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-xl border ${errors.clothingType ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'} bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all`}
          >
            <option value="">Select Type</option>
            <option value="casual">Casual Wear</option>
            <option value="formal">Formal Wear</option>
            <option value="party">Party Wear</option>
            <option value="traditional">Traditional Wear</option>
            <option value="winter">Winter Wear</option>
          </select>
          {errors.clothingType && <p className="text-red-500 text-xs mt-1 font-medium">{errors.clothingType}</p>}
        </div>

        {/* Size and Condition Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Size</label>
            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border ${errors.size ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'} bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all`}
            >
              <option value="">Select Size</option>
              <option value="xs">XS</option>
              <option value="s">S</option>
              <option value="m">M</option>
              <option value="l">L</option>
              <option value="xl">XL</option>
              <option value="xxl">XXL</option>
            </select>
            {errors.size && <p className="text-red-500 text-xs mt-1 font-medium">{errors.size}</p>}
          </div>
          <div>
            <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Condition</label>
            <div className="flex gap-4 pt-2">
              {['New', 'Good', 'Fair'].map((c) => (
                <label key={c} className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="condition"
                    value={c.toLowerCase()}
                    checked={formData.condition === c.toLowerCase()}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <span className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${formData.condition === c.toLowerCase() ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-600 border-zinc-200 dark:border-zinc-700 group-hover:border-emerald-500'}`}>
                    {c}
                  </span>
                </label>
              ))}
            </div>
            {errors.condition && <p className="text-red-500 text-xs mt-1 font-medium">{errors.condition}</p>}
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Pick-up Location</label>
          <input
            type="text"
            name="location"
            placeholder="e.g. Downtown, City Center"
            value={formData.location}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-xl border ${errors.location ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'} bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all`}
          />
          {errors.location && <p className="text-red-500 text-xs mt-1 font-medium">{errors.location}</p>}
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Upload Image</label>
          <div className="relative group">
            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden aspect-video border-2 border-emerald-500">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={() => { setImagePreview(null); setFormData(prev => ({ ...prev, image: '' })); }}
                  className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                {isUploading && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-white text-sm font-bold animate-pulse">Uploading...</div>
                  </div>
                )}
              </div>
            ) : (
              <label className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl p-8 text-center hover:border-emerald-500 transition-all bg-zinc-50 dark:bg-zinc-800/50 cursor-pointer flex flex-col items-center group">
                <input type="file" accept="image/*" className="sr-only" onChange={handleImageChange} />
                <svg className="w-10 h-10 text-zinc-400 mb-4 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Click to upload dress image</p>
                <p className="text-xs text-zinc-400 mt-1">High quality photos help in faster matching</p>
              </label>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Description</label>
          <textarea
            name="description"
            rows={4}
            placeholder="Tell us more about the dress..."
            value={formData.description}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-xl border ${errors.description ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'} bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all`}
          />
          {errors.description && <p className="text-red-500 text-xs mt-1 font-medium">{errors.description}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all active:scale-95 flex items-center justify-center gap-3 ${isSubmitting || isUploading ? 'bg-emerald-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'}`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : 'Submit Donation'}
        </button>
      </div>
    </form>
  );
}
