import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Service, FormField, AddonService, AddonSettings } from '../types';
import { ArrowLeft, MapPin, Check } from 'lucide-react';
import DatePicker from './DatePicker';

interface BookingFormProps {
  service: Service;
  selectedAddons: string[];
  onBack: () => void;
  onSuccess: () => void;
}

const termsContent = `
Terms & Conditions

1. Our charges for the placement of Housekeeping service maid are Rs. 16,500/-

2. Initially client has to book the services by paying online of Rs.5,000/- in advance
(refundable only in case Just Workers does not provide maid). If Just Workers is
unable to provide the maid within a week then we will refund the full amount paid as
deposit.

3. Maximum of 2 replacements in one year contract.

4. The client undertakes to notify Just Workers immediately upon agreeing to hire a
candidate introduced by Just Workers.

5. An invoice will be sent to the client upon commencement of employment and the
placement fee is payable immediately on the date of joining of the candidate.

6. Introductions are strictly confidential. If Just Workers introduces a candidate to the
client then introduces to a third party, who hires the candidate on either full time or
part time, the client agrees to pay Just Workers the placement charges.

7. While every endeavor is made by Just Workers to introduce satisfactory candidates
to the client, it is the responsibility of the client to connect with the suitability of an
applicant before hiring them.

8. Prior to the placement of the maid, the client has to give us the job description' of
the type of work the maid needs to do. The client cannot make the maid do anything
outside the job description. If the maid leaves because the client asked her to do
anything outside the job description then Just Workers will not replace the maid and
neither refund the placement charges paid by the client.

9. Client has to provide all the basic needs for the maid such as room, bed, food,
tooth paste, soap, shampoo and other home necessities etc. along with 2 leave in a
month for 24hrs Live-in Maid. If the maid is hired for under 8hrs or above work, he/she
is entitled for 1 leave in a week it can be either weekend or a weekday depending on
the client requirement.

10. Staff/Maid will only work Maximum 12hrs for Live-in maid service and can’t be
asked to do any working during midnight or any early morning hours. 

11. Important Note on Baby Care: Babies between 0 to 3 Years the nanny will do 80%
baby care work and 20% other work depending the work profile she has selected for.
This is applicable only when there is no one else to look after the baby. As long as any
of the family members can attend to the baby it is fine to ask the Nanny to do other
work as informed during the recruiting process.

Just Workers C/O Truesmart Technologies No 64, 9th B Main Rd, HRBR Layout 1st Block, Chairman
Layout, Kalyan Nagar, Bengaluru, Karnataka 560043
Phone: 8660377572 | Email: contact@justworkers.com | Web: www.justworkers.com

I. Only family members can assign work to the staff/maid no extended family or
friends can order the maid to do anything. They will work according to schedule
given to them by the property owner.
II. 24hrs Live-in maids must and should take 2 leaves in the month until and unless
they have agreed with the client to accumulate leaves for going to their
hometown or visiting their family.
III. Staff/Maid cannot be confined to their servant quarters after work or during
break time, they should have the liberty to move around.
IV. If there are elderly people in the family it is advised to have them informed
about the work timings of the maid and also brief them on the contract T&C.

The Client has to avail the services for at least 3 months from the agreement date
to get refund. However, after 3month the client is not eligible for any refund.
Client has to notify Just Workers at least 24hrs prior through cancellation email
Client has to clear the entire amount they owe to staff/maid before refund
request.
Refund of placement charges on a prorate basis will be processed from 7 to 45
working days from the cancellation date.

12. This contract will be valid for one year only, from the date of agreement and if the
client wants to continue then the client has to renew the contract with Just Workers at
a discounted price.

13. Client has to wait for at least 7 working days (Replacement Period) for
replacement. If Just Workers fails to replace in this period, Client has all rights to
cancel and claim for refund of placement charges on prorate basis.

14. In case client opts for other maid by themselves within the Replacement Period,
Then client is not eligible for refund.

15. At any given point of time if there is any crime done by the candidate (Civil or
criminal) Just Workers would not be responsible for the same. Just Workers may
choose to assist the client in terms of the details provided by maid to us.

16. In case of part-time maids (Less than 24 hours) the client will check the bags,
purse or any other thing that the maid is carrying before the maid enters the home
and before the maid leaves the home. This is only for the safety of the client.

17. The client agrees that the maid will be not be tortured, harmed mentally or
physically. If the maid leaves due to any such reason, Just Workers will not replace
the maid and neither refund the placement charges paid by the client.

18. The Client can terminate this agreement at any point of time for any reason with
the below conditions.

19. The clients are not supposed to discuss the payment details to the maid for any
reason. The payment has to be made online or cash only to Just Workers.

Just Workers C/O Truesmart Technologies No 64, 9th B Main Rd, HRBR Layout 1st Block, Chairman
Layout, Kalyan Nagar, Bengaluru, Karnataka 560043
Phone: 8660377572 | Email: contact@justworkers.com | Web: www.justworkers.com

20. If the client wants to hire the maid on their own roles then Client has to pay Rs.
5,000 in addition to the placement charges and the 1-year contract will be forfeited.

21. Clients should not pay any monetary or non-monetary amount, such as loans,
salary advances, or gifts, to staff/maids without informing Just Workers in advance.
Any rewards and recognition should be processed through Just Workers.

21. If you hire the Just Worker maid without informing us then Just Workers has all the
rights to claim fine up to 3 months’ salary of the maid from the client upon
investigation.

22. Monthly salary for the maid should be made to Just Workers only.

23. Salary may vary depending on the nation minimum wage. Hence, during
replacement the wage may go up as per NMW.

24. Job Description - a) Cook/Babycare

25. Pickup & Drop Facility for 24/7-Live-in Maid. First 5 km will be paid by the company
& anything over 5 km will be billed to the client. If the client wishes they may also visit
our office and pick the Maid to avoid the cost of transportation.

26. Below are the monthly packages with validity.

Package
Reg Fee
Initial Payment
Monthly Salary
Validity

Cooking &
Baby care
INR 16,500
INR 18,500 to
20,000/-
1 Year

Just Workers C/O Truesmart Technologies No 64, 9th B Main Rd, HRBR Layout 1st Block, Chairman
Layout, Kalyan Nagar, Bengaluru, Karnataka 560043
Phone: 8660377572 | Email: contact@justworkers.com | Web: www.justworkers.com

Payment Terms and Conditions:

➢ Rs. 5,000/- to be paid in advance before the maid visit via Online or IMPS
➢ Rs. 11,500/- to be paid after joining completion.

Team & Conditions of Maid’s Salary:

Maid’s salary should be credited on or before 1st of every calendar month to Just
Workers Account as mentioned in the agreement:

Any amount as gift or incentives can be given to the Maid’s directly. However, you
need to keep Just Workers informed so that we can put her Name on the list of client
appreciation and testimonials.

I                              hereby acknowledge that I have read, understand and agree to the
terms of this document relating to service offered by Just Workers.

Client’s Name:                                                                                For Just Workers.

Date: 
Place:                                                                                           Signature Authorized Signature

Just Workers C/O Truesmart Technologies No 64, 9th B Main Rd, HRBR Layout 1st Block, Chairman
Layout, Kalyan Nagar, Bengaluru, Karnataka 560043
Phone: 8660377572 | Email: contact@justworkers.com | Web: www.justworkers.com
`;

const privacyContent = `
Privacy Policy

At Just Workers, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us in other ways.

1. Information We Collect
We collect information that you provide directly to us, such as when you register for an account, book a service, or communicate with us. This may include your name, email address, phone number, address, and payment information.

2. How We Use Your Information
We use the information we collect to provide and improve our services, process bookings, communicate with you, and comply with legal obligations.

3. Sharing Your Information
We do not sell your personal information. We may share it with third-party service providers to facilitate our services, such as payment processors.

4. Data Security
We implement reasonable security measures to protect your information. However, no method of transmission over the internet is completely secure.

5. Your Rights
You have the right to access, update, or delete your information. Contact us at contact@justworkers.com for assistance.

6. Changes to This Policy
We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on our website.

Last Updated: November 06, 2025
`;

export default function BookingForm({
  service,
  selectedAddons,
  onBack,
  onSuccess,
}: BookingFormProps) {
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [addons, setAddons] = useState<AddonService[]>([]);
  const [addonSettings, setAddonSettings] = useState<AddonSettings | null>(
    null
  );
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [fetchingLocation, setFetchingLocation] = useState(false);
  const [acceptedTermsAndPrivacy, setAcceptedTermsAndPrivacy] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchFormData();
  }, []);

  const fetchFormData = async () => {
    try {
      const [fieldsResult, addonsResult, settingsResult] = await Promise.all([
        supabase
          .from('form_fields')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabase
          .from('addon_services')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabase.from('addon_settings').select('*').maybeSingle(),
      ]);
      if (fieldsResult.data) setFormFields(fieldsResult.data);
      if (addonsResult.data) setAddons(addonsResult.data);
      if (settingsResult.data) setAddonSettings(settingsResult.data);
    } catch (error) {
      console.error('Error fetching form data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (fieldName: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  const getCurrentLocation = (fieldName: string) => {
    setFetchingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = `${position.coords.latitude}, ${position.coords.longitude}`;
          handleInputChange(fieldName, location);
          setFetchingLocation(false);
        },
        () => {
          alert('Unable to retrieve your location');
          setFetchingLocation(false);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
      setFetchingLocation(false);
    }
  };

  const calculateTotal = () => {
    let total = service.price;
    if (service.setup_fee) total = service.setup_fee;
    const freeCount = addonSettings?.free_addons_count || 0;
    const paidAddons = selectedAddons.slice(freeCount);
    paidAddons.forEach((addonId) => {
      const addon = addons.find((a) => a.id === addonId);
      if (addon) total += addon.price;
    });
    return total;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTermsAndPrivacy) {
      alert(
        'Please accept the Terms & Conditions and Privacy Policy before submitting.'
      );
      return;
    }
    setSubmitting(true);
    try {
      const requiredFields = formFields.filter((f) => f.is_required);
      for (const field of requiredFields) {
        if (!formData[field.field_name]) {
          alert(`Please fill in ${field.field_label}`);
          setSubmitting(false);
          return;
        }
      }
      const updatedFormData = {
        ...formData,
        accepted_terms_and_privacy: acceptedTermsAndPrivacy,
      };
      const { error } = await supabase.from('bookings').insert({
        service_id: service.id,
        form_data: updatedFormData,
        selected_addons: selectedAddons,
        total_amount: calculateTotal(),
        status: 'pending',
      });
      if (error) throw error;
      alert('Booking submitted successfully!');
      onSuccess();
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const freeAddonCount = addonSettings?.free_addons_count || 0;
  const isButtonDisabled = submitting || !acceptedTermsAndPrivacy;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 lg:max-w-[90vw]">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8 font-medium group transition-all"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Add-ons
          </button>
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
              <h1 className="text-2xl font-extrabold ">
                Complete Your Booking
              </h1>
              <p className="text-sm text-blue-100 mt-1 mb-4">{service.name}</p>
              {selectedAddons.length > 0 && (
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-sm text-white font-medium">
                    {selectedAddons.length} add-on
                    {selectedAddons.length > 1 ? 's' : ''} selected
                  </p>
                </div>
              )}
            </div>
            <div className="p-8">
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
              >
                {formFields.map((field) => (
                  <div key={field.id} className="group">
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      {field.field_label}
                      {field.is_required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </label>
                    {field.field_type === 'text' && (
                      <input
                        type="text"
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        value={(formData[field.field_name] as string) || ''}
                        onChange={(e) =>
                          handleInputChange(field.field_name, e.target.value)
                        }
                        required={field.is_required}
                      />
                    )}
                    {field.field_type === 'number' && (
                      <input
                        type="number"
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        value={(formData[field.field_name] as number) || ''}
                        onChange={(e) =>
                          handleInputChange(
                            field.field_name,
                            parseFloat(e.target.value) || 0
                          )
                        }
                        required={field.is_required}
                      />
                    )}
                    {field.field_type === 'email' && (
                      <input
                        type="email"
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        value={(formData[field.field_name] as string) || ''}
                        onChange={(e) =>
                          handleInputChange(field.field_name, e.target.value)
                        }
                        required={field.is_required}
                      />
                    )}
                    {field.field_type === 'mobile' && (
                      <input
                        type="tel"
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        value={(formData[field.field_name] as string) || ''}
                        onChange={(e) =>
                          handleInputChange(field.field_name, e.target.value)
                        }
                        required={field.is_required}
                      />
                    )}
                    {field.field_type === 'paragraph' && (
                      <textarea
                        placeholder={field.placeholder}
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                        value={(formData[field.field_name] as string) || ''}
                        onChange={(e) =>
                          handleInputChange(field.field_name, e.target.value)
                        }
                        required={field.is_required}
                      />
                    )}
                    {field.field_type === 'dropdown' && (
                      <select
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        value={(formData[field.field_name] as string) || ''}
                        onChange={(e) =>
                          handleInputChange(field.field_name, e.target.value)
                        }
                        required={field.is_required}
                      >
                        <option value="">Select an option</option>
                        {field.options.map((option, index) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    )}
                    {field.field_type === 'multiselect' && (
                      <select
                        multiple
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        value={(formData[field.field_name] as string[]) || []}
                        onChange={(e) => {
                          const selected = Array.from(
                            e.target.selectedOptions,
                            (option) => option.value
                          );
                          handleInputChange(field.field_name, selected);
                        }}
                        required={field.is_required}
                      >
                        {field.options.map((option, index) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    )}
                    {field.field_type === 'address' && (
                      <div>
                        <textarea
                          placeholder={field.placeholder}
                          rows={3}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none mb-3"
                          value={(formData[field.field_name] as string) || ''}
                          onChange={(e) =>
                            handleInputChange(field.field_name, e.target.value)
                          }
                          required={field.is_required}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            getCurrentLocation(field.field_name as string)
                          }
                          disabled={fetchingLocation}
                          className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <MapPin size={16} />
                          {fetchingLocation
                            ? 'Getting location...'
                            : 'Use Current Location'}
                        </button>
                      </div>
                    )}
                    {field.field_type === 'date' && (
                      <DatePicker
                        value={(formData[field.field_name] as string) || ''}
                        onChange={(date) =>
                          handleInputChange(field.field_name, date)
                        }
                        minDate={new Date()}
                        required={field.is_required}
                      />
                    )}
                  </div>
                ))}
                <div className="col-span-full bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 shadow-xl mt-8">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-blue-100 text-sm font-medium mb-1">
                        Total Amount
                      </div>
                      <div className="text-4xl font-extrabold text-white">
                        ₹{calculateTotal().toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-full space-y-4">
                  <div className="flex items-start p-4 bg-gray-50 rounded-xl">
                    <input
                      type="checkbox"
                      id="termsAndPrivacy"
                      checked={acceptedTermsAndPrivacy}
                      onChange={(e) => {
                        if (e.target.checked && !acceptedTermsAndPrivacy) {
                          setShowModal(true);
                        } else {
                          setAcceptedTermsAndPrivacy(e.target.checked);
                        }
                      }}
                      className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label
                      htmlFor="termsAndPrivacy"
                      className="ml-3 block text-sm leading-6 text-gray-900 cursor-pointer flex-1"
                    >
                      I accept the{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowModal(true);
                        }}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        Terms & Conditions and Privacy Policy
                      </button>
                    </label>
                  </div>
                </div>
                <div className="col-span-full">
                  <button
                    type="submit"
                    disabled={isButtonDisabled}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Processing...
                      </span>
                    ) : (
                      'Confirm Booking'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and Privacy Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl m-4">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Terms & Conditions and Privacy Policy
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="mb-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">
                    Terms & Conditions
                  </h3>
                  <pre className="whitespace-pre-wrap text-gray-700 bg-gray-50 p-4 rounded-lg font-mono text-xs max-h-48 overflow-y-auto">
                    {termsContent}
                  </pre>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">
                    Privacy Policy
                  </h3>
                  <pre className="whitespace-pre-wrap text-gray-700 bg-gray-50 p-4 rounded-lg font-mono text-xs max-h-48 overflow-y-auto">
                    {privacyContent}
                  </pre>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="font-medium mb-3 text-gray-900">
                  Acknowledgment and Signature
                </p>
                <p className="text-sm text-gray-600 mb-4 italic">
                  I hereby acknowledge that I have read, understand and agree to
                  the terms of this document relating to service offered by Just
                  Workers, including Terms & Conditions and Privacy Policy.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Client’s Name:
                    </label>
                    <input
                      type="text"
                      value={(formData.name as string) || ''}
                      onChange={(e) =>
                        handleInputChange('name', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date:
                    </label>
                    <input
                      type="date"
                      value={
                        (formData.date as string) ||
                        new Date().toISOString().split('T')[0]
                      }
                      onChange={(e) =>
                        handleInputChange('date', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Place:
                  </label>
                  <input
                    type="text"
                    value={(formData.place as string) || ''}
                    onChange={(e) => handleInputChange('place', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your city/place"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Signature (Type your name to sign):
                  </label>
                  <input
                    type="text"
                    value={
                      (formData.signature as string) ||
                      (formData.name as string) ||
                      ''
                    }
                    onChange={(e) =>
                      handleInputChange('signature', e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                    placeholder="Type your name here to digitally sign"
                  />
                  {(formData.signature || formData.name) && (
                    <p className="text-xs text-green-600 mt-1 flex items-center">
                      <Check size={12} className="mr-1" /> Digitally signed by{' '}
                      {(formData.signature || formData.name) as string}
                    </p>
                  )}
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (formData.signature || formData.name) {
                        setAcceptedTermsAndPrivacy(true);
                        setShowModal(false);
                      } else {
                        alert(
                          'Please provide your signature by typing your name.'
                        );
                      }
                    }}
                    disabled={!formData.signature && !formData.name}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    <Check size={16} />
                    Sign & Agree
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
