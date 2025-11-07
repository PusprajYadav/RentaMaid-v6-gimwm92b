import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { ContactSubmission } from '../../types';
import { Eye } from 'lucide-react';

export default function ContactSubmissionsManagement() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const { data } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setSubmissions(data);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: ContactSubmission['status']) => {
    try {
      await supabase
        .from('contact_submissions')
        .update({ status })
        .eq('id', id);

      alert('Status updated!');
      fetchSubmissions();
      if (selectedSubmission?.id === id) {
        const updated = submissions.find((s) => s.id === id);
        if (updated) setSelectedSubmission({ ...updated, status });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (selectedSubmission) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Contact Submission Details</h2>
          <button
            onClick={() => setSelectedSubmission(null)}
            className="text-gray-600 hover:text-gray-900"
          >
            Back to List
          </button>
        </div>

        <div className="bg-white border rounded-lg p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-500">Name</label>
            <p className="text-gray-900 font-medium">{selectedSubmission.name}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-500">Email</label>
            <p className="text-gray-900">{selectedSubmission.email}</p>
          </div>

          {selectedSubmission.phone && (
            <div>
              <label className="text-sm font-medium text-gray-500">Phone</label>
              <p className="text-gray-900">{selectedSubmission.phone}</p>
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-gray-500">Message</label>
            <p className="text-gray-900 whitespace-pre-wrap bg-gray-50 rounded-lg p-4">
              {selectedSubmission.message}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-500">Status</label>
            <select
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedSubmission.status}
              onChange={(e) =>
                updateStatus(selectedSubmission.id, e.target.value as ContactSubmission['status'])
              }
            >
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="responded">Responded</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-500">Submitted At</label>
            <p className="text-gray-900">
              {new Date(selectedSubmission.created_at).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Contact Submissions</h2>

      {submissions.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No contact submissions yet</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {submissions.map((submission) => (
            <div key={submission.id} className="bg-white border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">{submission.name}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        submission.status === 'new'
                          ? 'bg-blue-100 text-blue-700'
                          : submission.status === 'read'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{submission.email}</p>
                  <p className="text-gray-700 text-sm line-clamp-2">{submission.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(submission.created_at).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedSubmission(submission);
                    if (submission.status === 'new') {
                      updateStatus(submission.id, 'read');
                    }
                  }}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Eye size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
