import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { HomepageBanner } from '../../types';
import { Edit, Trash2, Plus } from 'lucide-react';

export default function BannerManagement() {
  const [banners, setBanners] = useState<HomepageBanner[]>([]);
  const [editing, setEditing] = useState<HomepageBanner | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const emptyBanner = {
    image_url: '',
    title: '',
    description: '',
    is_active: true,
    sort_order: 0,
  };

  const [formData, setFormData] = useState(emptyBanner);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const { data } = await supabase
        .from('homepage_banner')
        .select('*')
        .order('sort_order', { ascending: true });

      if (data) setBanners(data);
    } catch (error) {
      console.error('Error fetching banners:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (banner: HomepageBanner) => {
    setEditing(banner);
    setFormData({
      image_url: banner.image_url,
      title: banner.title,
      description: banner.description,
      is_active: banner.is_active,
      sort_order: banner.sort_order,
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    try {
      if (editing) {
        await supabase
          .from('homepage_banner')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editing.id);
      } else {
        await supabase.from('homepage_banner').insert(formData);
      }
      alert('Banner saved successfully!');
      setShowForm(false);
      setEditing(null);
      setFormData(emptyBanner);
      fetchBanners();
    } catch (error) {
      console.error('Error saving banner:', error);
      alert('Failed to save banner');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this banner?')) return;

    try {
      await supabase.from('homepage_banner').delete().eq('id', id);
      alert('Banner deleted successfully!');
      fetchBanners();
    } catch (error) {
      console.error('Error deleting banner:', error);
      alert('Failed to delete banner');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {editing ? 'Edit Banner' : 'Add New Banner'}
          </h2>
          <button
            onClick={() => {
              setShowForm(false);
              setEditing(null);
              setFormData(emptyBanner);
            }}
            className="text-gray-600 hover:text-gray-900"
          >
            Cancel
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Banner Title</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              placeholder="https://images.pexels.com/..."
            />
          </div>

          {formData.image_url && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
              <img
                src={formData.image_url}
                alt="Banner preview"
                className="w-full h-64 object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
              <input
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.sort_order}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) })}
              />
              <p className="text-xs text-gray-500 mt-1">Lower numbers appear first</p>
            </div>

            <div className="flex items-end">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="is_active" className="ml-2 text-sm text-gray-700">
                  Active
                </label>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700"
          >
            Save Banner
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Homepage Banners (Carousel)</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" />
          Add Banner
        </button>
      </div>

      {banners.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No banners yet. Add your first banner to get started.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {banners.map((banner) => (
            <div key={banner.id} className="bg-white border rounded-lg overflow-hidden">
              <div className="flex">
                <img
                  src={banner.image_url}
                  alt={banner.title}
                  className="w-48 h-32 object-cover"
                />
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg">{banner.title}</h3>
                        {banner.is_active ? (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                            Active
                          </span>
                        ) : (
                          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                            Inactive
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2 mb-2">{banner.description}</p>
                      <p className="text-xs text-gray-500">Sort Order: {banner.sort_order}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(banner)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(banner.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {banners.length > 0 && (
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> Banners will automatically rotate every 5 seconds on the homepage.
            Use the sort order to control the sequence. Only active banners will be displayed.
          </p>
        </div>
      )}
    </div>
  );
}
