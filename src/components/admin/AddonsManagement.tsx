import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { AddonService, AddonSettings } from '../../types';
import { Edit, Trash2, Plus } from 'lucide-react';

export default function AddonsManagement() {
  const [addons, setAddons] = useState<AddonService[]>([]);
  const [settings, setSettings] = useState<AddonSettings | null>(null);
  const [editing, setEditing] = useState<AddonService | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const emptyAddon = {
    name: '',
    description: '',
    price: 0,
    image_url: '',
    is_active: true,
    sort_order: 0,
  };

  const [formData, setFormData] = useState(emptyAddon);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [addonsResult, settingsResult] = await Promise.all([
        supabase
          .from('addon_services')
          .select('*')
          .order('sort_order', { ascending: true }),
        supabase
          .from('addon_settings')
          .select('*')
          .maybeSingle(),
      ]);

      if (addonsResult.data) setAddons(addonsResult.data);
      if (settingsResult.data) setSettings(settingsResult.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (addon: AddonService) => {
    setEditing(addon);
    setFormData({
      name: addon.name,
      description: addon.description,
      price: addon.price,
      image_url: addon.image_url || '',
      is_active: addon.is_active,
      sort_order: addon.sort_order,
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    try {
      if (editing) {
        await supabase
          .from('addon_services')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editing.id);
      } else {
        await supabase.from('addon_services').insert(formData);
      }
      alert('Add-on saved successfully!');
      setShowForm(false);
      setEditing(null);
      setFormData(emptyAddon);
      fetchData();
    } catch (error) {
      console.error('Error saving add-on:', error);
      alert('Failed to save add-on');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this add-on?')) return;

    try {
      await supabase.from('addon_services').delete().eq('id', id);
      alert('Add-on deleted successfully!');
      fetchData();
    } catch (error) {
      console.error('Error deleting add-on:', error);
      alert('Failed to delete add-on');
    }
  };

  const updateSettings = async (freeCount: number) => {
    try {
      if (settings) {
        await supabase
          .from('addon_settings')
          .update({
            free_addons_count: freeCount,
            updated_at: new Date().toISOString(),
          })
          .eq('id', settings.id);
      }
      alert('Settings updated successfully!');
      fetchData();
    } catch (error) {
      console.error('Error updating settings:', error);
      alert('Failed to update settings');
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
            {editing ? 'Edit Add-on' : 'Add New Add-on'}
          </h2>
          <button
            onClick={() => {
              setShowForm(false);
              setEditing(null);
              setFormData(emptyAddon);
            }}
            className="text-gray-600 hover:text-gray-900"
          >
            Cancel
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Add-on Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={3}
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
              placeholder="https://example.com/addon-image.jpg"
            />
            {formData.image_url && (
              <div className="mt-3">
                <img
                  src={formData.image_url}
                  alt="Preview"
                  className="w-full h-40 object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
              <input
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.sort_order}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) })}
              />
            </div>
          </div>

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

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700"
          >
            Save Add-on
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Add-on Settings</h3>
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Free Add-ons per Booking:</label>
          <input
            type="number"
            min="0"
            className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={settings?.free_addons_count || 0}
            onChange={(e) => updateSettings(parseInt(e.target.value))}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Add-on Services</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} className="mr-2" />
          Add Add-on
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {addons.map((addon) => (
          <div key={addon.id} className="bg-white border rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-lg">{addon.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{addon.description}</p>
                <div className="mt-2 flex items-center gap-4 text-sm">
                  <span className="font-semibold">${addon.price.toFixed(2)}</span>
                  <span className={addon.is_active ? 'text-green-600' : 'text-red-600'}>
                    {addon.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(addon)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(addon.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
