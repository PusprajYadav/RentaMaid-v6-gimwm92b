import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Booking, Service, AddonService } from '../../types';
import { Eye, Download, Upload } from 'lucide-react';

interface BookingWithDetails extends Booking {
  service?: Service;
  addon_details?: AddonService[];
}

export default function BookingsManagement() {
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [selectedBooking, setSelectedBooking] =
    useState<BookingWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });

      if (!bookingsData) {
        setLoading(false);
        return;
      }

      const { data: servicesData } = await supabase
        .from('services')
        .select('*');

      const { data: addonsData } = await supabase
        .from('addon_services')
        .select('*');

      const servicesMap = new Map((servicesData || []).map((s) => [s.id, s]));
      const addonsMap = new Map((addonsData || []).map((a) => [a.id, a]));

      const enrichedBookings = bookingsData.map((booking) => ({
        ...booking,
        service: servicesMap.get(booking.service_id),
        addon_details: booking.selected_addons
          .map((addonId) => addonsMap.get(addonId))
          .filter((addon): addon is AddonService => addon !== undefined),
      }));

      setBookings(enrichedBookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const headers = [
      'ID',
      'Service ID',
      'Service Name',
      'Status',
      'Total Amount',
      'Selected Addons (IDs)',
      'Addons (Names)',
      'Form Data',
      'Created At',
      'Updated At',
    ];
    const csvContent = [
      headers.join(','),
      ...bookings.map((booking) =>
        [
          `"${booking.id}"`,
          `"${booking.service_id}"`,
          `"${booking.service?.name || ''}"`,
          `"${booking.status}"`,
          booking.total_amount,
          `"${JSON.stringify(booking.selected_addons)}"`,
          `"${booking.addon_details?.map((a) => a.name).join(', ') || ''}"`,
          `"${JSON.stringify(booking.form_data)}"`,
          `"${booking.created_at}"`,
          `"${booking.updated_at || ''}"`,
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `bookings-${new Date().toISOString().split('T')[0]}.csv`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImporting(true);
    try {
      const text = await file.text();
      const lines = text.split('\n');
      if (lines.length < 2) {
        alert('Invalid CSV file: No data rows found.');
        return;
      }

      const headerLine = lines[0].trim();
      const headers = headerLine
        .split(',')
        .map((h) => h.replace(/"/g, '').trim().toLowerCase());
      const dataLines = lines.slice(1);

      const idIdx = headers.indexOf('id');
      const serviceIdIdx = headers.indexOf('service id');
      const statusIdx = headers.indexOf('status');
      const totalAmountIdx = headers.indexOf('total amount');
      const selectedAddonsIdx =
        headers.indexOf('selected addons (ids)') !== -1
          ? headers.indexOf('selected addons (ids)')
          : headers.indexOf('selected addons');
      const formDataIdx = headers.indexOf('form data');
      const createdAtIdx = headers.indexOf('created at');
      const updatedAtIdx = headers.indexOf('updated at');

      const requiredIndices = [idIdx, serviceIdIdx, statusIdx];
      if (requiredIndices.some((idx) => idx === -1)) {
        alert(
          'Invalid CSV file: Missing required columns (ID, Service ID, Status).'
        );
        return;
      }

      const importData: Partial<Booking>[] = [];
      let validCount = 0;

      dataLines.forEach((line) => {
        if (!line.trim()) return;
        const values = line.split(',');
        const id = values[idIdx]?.replace(/"/g, '') || '';
        const serviceId = values[serviceIdIdx]?.replace(/"/g, '') || '';
        const status = values[statusIdx]?.replace(/"/g, '') || '';
        if (!id || !serviceId || !status) return;

        try {
          const totalAmount = parseFloat(values[totalAmountIdx] || '0');
          let selectedAddons: string[] = [];
          if (selectedAddonsIdx !== -1) {
            const addonsStr =
              values[selectedAddonsIdx]?.replace(/"/g, '') || '[]';
            selectedAddons = JSON.parse(addonsStr);
          }
          const formDataStr = values[formDataIdx]?.replace(/"/g, '') || '{}';
          const formData = JSON.parse(formDataStr);
          const createdAt =
            values[createdAtIdx]?.replace(/"/g, '') || new Date().toISOString();
          const updatedAt =
            values[updatedAtIdx]?.replace(/"/g, '') || new Date().toISOString();

          importData.push({
            id,
            service_id: serviceId,
            status: status as Booking['status'],
            total_amount: isNaN(totalAmount) ? 0 : totalAmount,
            selected_addons: Array.isArray(selectedAddons)
              ? selectedAddons
              : [],
            form_data: formData,
            created_at: createdAt,
            updated_at: updatedAt,
          });
          validCount++;
        } catch (parseError) {
          console.warn('Skipping invalid row:', parseError);
        }
      });

      if (validCount === 0) {
        alert('No valid data found in the file.');
        return;
      }

      // Upsert to Supabase (insert new, update existing)
      const { error } = await supabase
        .from('bookings')
        .upsert(importData, { onConflict: 'id' });

      if (error) {
        console.error('Import error:', error);
        alert('Failed to import data. Check console for details.');
      } else {
        alert(`${validCount} bookings imported/updated successfully!`);
        fetchBookings(); // Refresh list
      }
    } catch (error) {
      console.error('Import error:', error);
      alert('Failed to process file. Ensure it is a valid CSV.');
    } finally {
      setImporting(false);
      event.target.value = ''; // Reset input
    }
  };

  const updateStatus = async (id: string, status: Booking['status']) => {
    try {
      await supabase
        .from('bookings')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);

      alert('Booking status updated!');
      fetchBookings();
      if (selectedBooking?.id === id) {
        const updated = bookings.find((b) => b.id === id);
        if (updated) setSelectedBooking(updated);
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Failed to update booking');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (selectedBooking) {
    const getStatusColor = (status: string) => {
      switch (status) {
        case 'pending':
          return 'bg-yellow-50 border-yellow-200 text-yellow-800';
        case 'confirmed':
          return 'bg-blue-50 border-blue-200 text-blue-800';
        case 'completed':
          return 'bg-green-50 border-green-200 text-green-800';
        case 'cancelled':
          return 'bg-red-50 border-red-200 text-red-800';
        default:
          return 'bg-gray-50 border-gray-200 text-gray-800';
      }
    };

    const getStatusBadgeColor = (status: string) => {
      switch (status) {
        case 'pending':
          return 'bg-yellow-100 text-yellow-700';
        case 'confirmed':
          return 'bg-blue-100 text-blue-700';
        case 'completed':
          return 'bg-green-100 text-green-700';
        case 'cancelled':
          return 'bg-red-100 text-red-700';
        default:
          return 'bg-gray-100 text-gray-700';
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Booking Details</h2>
          <button
            onClick={() => setSelectedBooking(null)}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Back to List
          </button>
        </div>

        <div
          className={`border-l-4 rounded-lg p-6 ${getStatusColor(
            selectedBooking.status
          )}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-2">Booking Reference</h3>
              <p className="font-mono text-sm">{selectedBooking.id}</p>
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedBooking.status}
              onChange={(e) =>
                updateStatus(
                  selectedBooking.id,
                  e.target.value as Booking['status']
                )
              }
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {selectedBooking.service && (
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Service Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Service Name
                    </span>
                    <p className="text-gray-900 font-semibold">
                      {selectedBooking.service.name}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500">
                        Base Price
                      </span>
                      <p className="text-2xl font-bold text-blue-600">
                        ${selectedBooking.service.price.toFixed(2)}
                      </p>
                    </div>
                    {selectedBooking.service.setup_fee > 0 && (
                      <div>
                        <span className="text-sm font-medium text-gray-500">
                          Setup Fee
                        </span>
                        <p className="text-xl font-semibold text-gray-900">
                          ${selectedBooking.service.setup_fee.toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {selectedBooking.addon_details &&
              selectedBooking.addon_details.length > 0 && (
                <div className="bg-white rounded-lg border p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Add-on Services ({selectedBooking.addon_details.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedBooking.addon_details.map((addon) => (
                      <div
                        key={addon.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        {addon.image_url && (
                          <img
                            src={addon.image_url}
                            alt={addon.name}
                            className="w-full h-32 object-cover rounded-lg mb-3"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {addon.name}
                        </h4>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {addon.description}
                        </p>
                        <div className="flex items-end justify-between">
                          <div>
                            <span className="text-xs text-gray-500">Price</span>
                            <p className="text-lg font-bold text-blue-600">
                              ${addon.price.toFixed(2)}
                            </p>
                          </div>
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusBadgeColor(
                              'confirmed'
                            )}`}
                          >
                            Selected
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Customer Information
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {Object.entries(selectedBooking.form_data).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="pb-3 border-b border-gray-100 last:border-b-0"
                    >
                      <span className="text-sm font-medium text-gray-500 capitalize">
                        {key.replace(/_/g, ' ')}
                      </span>
                      <p className="text-gray-900 mt-1">
                        {Array.isArray(value)
                          ? value.join(', ')
                          : String(value)}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
              <h3 className="text-sm font-medium text-blue-100 mb-2">
                Total Amount
              </h3>
              <p className="text-4xl font-bold mb-4">
                ${selectedBooking.total_amount.toFixed(2)}
              </p>
              <div className="text-xs text-blue-100">
                <p>
                  Created:{' '}
                  {new Date(selectedBooking.created_at).toLocaleDateString()}
                </p>
                <p className="mt-1">
                  {new Date(selectedBooking.created_at).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Pricing Breakdown
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service</span>
                  <span className="font-semibold text-gray-900">
                    ${selectedBooking.service?.price.toFixed(2)}
                  </span>
                </div>
                {selectedBooking.service?.setup_fee ? (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Setup Fee</span>
                    <span className="font-semibold text-gray-900">
                      ${selectedBooking.service.setup_fee.toFixed(2)}
                    </span>
                  </div>
                ) : null}
                {selectedBooking.addon_details &&
                  selectedBooking.addon_details.length > 0 && (
                    <>
                      <div className="border-t border-gray-200 pt-2 mt-2">
                        {selectedBooking.addon_details.map((addon) => (
                          <div
                            key={addon.id}
                            className="flex justify-between py-1"
                          >
                            <span className="text-gray-600 truncate">
                              {addon.name}
                            </span>
                            <span className="font-semibold text-gray-900 flex-shrink-0 ml-2">
                              ${addon.price.toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-bold text-base text-blue-600">
                  <span>Total</span>
                  <span>${selectedBooking.total_amount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Status</h3>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadgeColor(
                  selectedBooking.status
                )}`}
              >
                {selectedBooking.status.charAt(0).toUpperCase() +
                  selectedBooking.status.slice(1)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Bookings Management
        </h2>
        <div className="flex gap-2">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Download size={16} />
            Export CSV
          </button>
          <label className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
            <Upload size={16} />
            {importing ? 'Importing...' : 'Import CSV'}
            <input
              type="file"
              accept=".csv"
              onChange={handleImportFile}
              className="hidden"
              disabled={importing}
            />
          </label>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-lg border p-12 text-center">
          <p className="text-gray-500 text-lg">No bookings yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {booking.service?.name || 'Service'}
                      </h3>
                      <p className="text-xs text-gray-500 font-mono">
                        ID: {booking.id.slice(0, 8)}...
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0 ${
                        booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : booking.status === 'confirmed'
                          ? 'bg-blue-100 text-blue-700'
                          : booking.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <span className="text-xs text-gray-500">
                        Total Amount
                      </span>
                      <p className="text-xl font-bold text-blue-600">
                        ${booking.total_amount.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500">Booked On</span>
                      <p className="text-sm text-gray-900">
                        {new Date(booking.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {booking.addon_details &&
                    booking.addon_details.length > 0 && (
                      <div className="mb-3">
                        <span className="text-xs text-gray-500 block mb-1">
                          Add-ons ({booking.addon_details.length})
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {booking.addon_details.slice(0, 3).map((addon) => (
                            <span
                              key={addon.id}
                              className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-200"
                            >
                              {addon.name}
                            </span>
                          ))}
                          {booking.addon_details.length > 3 && (
                            <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                              +{booking.addon_details.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                  {Object.keys(booking.form_data).length > 0 && (
                    <div className="text-xs text-gray-600 space-y-1">
                      {Object.entries(booking.form_data)
                        .slice(0, 2)
                        .map(([key, value]) => (
                          <p key={key}>
                            <span className="font-medium capitalize">
                              {key.replace(/_/g, ' ')}:
                            </span>{' '}
                            {String(value).slice(0, 30)}
                            {String(value).length > 30 ? '...' : ''}
                          </p>
                        ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setSelectedBooking(booking)}
                  className="flex-shrink-0 inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="View Details"
                >
                  <Eye size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
