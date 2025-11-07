import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Star, Edit, Trash2, Plus } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface Review {
  id: number;
  reviewer_name: string;
  review_text: string;
  rating: number;
  photo_url?: string;
}

const initialForm = {
  reviewer_name: '',
  review_text: '',
  rating: 1,
  photo_url: '',
};

const COLORS = [
  'bg-red-500',
  'bg-orange-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-teal-500',
  'bg-sky-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-fuchsia-500',
  'bg-rose-500',
];

const getInitial = (name?: string) =>
  name?.trim()?.charAt(0).toUpperCase() || '?';

const colorFromName = (name?: string) => {
  if (!name) return COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash; // convert to 32bit int
  }
  const idx = Math.abs(hash) % COLORS.length;
  return COLORS[idx];
};

const GoogleReviewsManagement: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState<any>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const { data, error } = await supabase
      .from('google_reviews')
      .select('*')
      .order('id', { ascending: false });
    if (error) {
      toast.error('Failed to fetch reviews');
    } else {
      setReviews(data || []);
    }
  };

  const openAddModal = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEditModal = (review: Review) => {
    // keep only fields we edit in the form
    setForm({
      reviewer_name: review.reviewer_name ?? '',
      review_text: review.review_text ?? '',
      rating: review.rating ?? 1,
      photo_url: review.photo_url ?? '',
    });
    setEditingId(review.id);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!form.reviewer_name || !form.review_text) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    if (editingId) {
      const { error } = await supabase
        .from('google_reviews')
        .update(form)
        .eq('id', editingId);
      if (error) {
        toast.error('Failed to update review');
      } else {
        toast.success('Review updated');
        fetchReviews();
      }
    } else {
      const { data, error } = await supabase
        .from('google_reviews')
        .insert([form])
        .select();
      if (error) {
        toast.error('Failed to add review');
      } else {
        toast.success('Review added');
        setReviews((prev) => [data![0], ...prev]);
      }
    }
    setLoading(false);
    setShowModal(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this review?')) return;
    const { error } = await supabase
      .from('google_reviews')
      .delete()
      .eq('id', id);
    if (error) {
      toast.error('Failed to delete');
    } else {
      setReviews((prev) => prev.filter((r) => r.id !== id));
      toast.success('Review deleted');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4">
      <Toaster />
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Manage Google Reviews</h1>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            <Plus size={18} /> Add Review
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg shadow-md p-4 border border-gray-200 flex flex-col"
            >
              <div className="flex items-center mb-4">
                {/* Google-style initial avatar */}
                <div
                  aria-hidden
                  className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 ${colorFromName(
                    review.reviewer_name
                  )}`}
                >
                  <span className="text-white font-semibold text-lg">
                    {getInitial(review.reviewer_name)}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold">{review.reviewer_name}</h3>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < (review.rating || 0)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-600 flex-1">
                {review.review_text.length > 80
                  ? review.review_text.slice(0, 80) + '...'
                  : review.review_text}
              </p>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => openEditModal(review)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(review.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? 'Edit Review' : 'Add Review'}
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Reviewer Name"
                value={form.reviewer_name}
                onChange={(e) =>
                  setForm({ ...form, reviewer_name: e.target.value })
                }
                className="border p-2 w-full rounded-md"
              />
              <textarea
                placeholder="Review Text"
                value={form.review_text}
                onChange={(e) =>
                  setForm({ ...form, review_text: e.target.value })
                }
                className="border p-2 w-full rounded-md"
              />
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`cursor-pointer ${
                      i < form.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                    onClick={() => setForm({ ...form, rating: i + 1 })}
                  />
                ))}
                <span className="text-sm text-gray-500">
                  {form.rating} Stars
                </span>
              </div>
              <input
                type="text"
                placeholder="Photo URL (optional)"
                value={form.photo_url}
                onChange={(e) =>
                  setForm({ ...form, photo_url: e.target.value })
                }
                className="border p-2 w-full rounded-md"
              />
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600"
                >
                  {loading ? 'Saving...' : editingId ? 'Update' : 'Add'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleReviewsManagement;
