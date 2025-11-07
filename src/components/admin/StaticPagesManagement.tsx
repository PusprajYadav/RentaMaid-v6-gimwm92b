import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { StaticPage } from '../../types';
import { Edit } from 'lucide-react';

export default function StaticPagesManagement() {
  const [pages, setPages] = useState<StaticPage[]>([]);
  const [editing, setEditing] = useState<StaticPage | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const { data } = await supabase.from('static_pages').select('*');

      if (data) setPages(data);
    } catch (error) {
      console.error('Error fetching pages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (page: StaticPage) => {
    setEditing(page);
    setFormData({
      title: page.title,
      content: page.content,
    });
  };

  const handleSave = async () => {
    if (!editing) return;

    try {
      await supabase
        .from('static_pages')
        .update({
          ...formData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', editing.id);

      alert('Page updated successfully!');
      setEditing(null);
      fetchPages();
    } catch (error) {
      console.error('Error saving page:', error);
      alert('Failed to save page');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Edit Page: {editing.page_key}</h2>
          <button
            onClick={() => setEditing(null)}
            className="text-gray-600 hover:text-gray-900"
          >
            Cancel
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Page Title</label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
          <textarea
            rows={15}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          />
        </div>

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700"
        >
          Save Page
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Static Pages</h2>

      <div className="grid grid-cols-1 gap-4">
        {pages.map((page) => (
          <div key={page.id} className="bg-white border rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-lg">{page.title}</h3>
                <p className="text-gray-600 text-sm mt-1">Key: {page.page_key}</p>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{page.content}</p>
                <p className="text-xs text-gray-400 mt-2">
                  Last updated: {new Date(page.updated_at).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => handleEdit(page)}
                className="text-blue-600 hover:text-blue-700"
              >
                <Edit size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
