export interface HomepageBanner {
  id: string;
  image_url: string;
  title: string;
  description: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  image_url: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  short_description: string;
  full_description: string;
  price: number;
  monthly_fee: number;
  setup_fee: number;
  main_image: string;
  features: string[];
  benefits: string[];
  gallery_images: string[];
  category_id: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface AddonService {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface AddonSettings {
  id: string;
  free_addons_count: number;
  updated_at: string;
}

export interface FormField {
  id: string;
  field_name: string;
  field_label: string;
  field_type: 'text' | 'number' | 'mobile' | 'email' | 'dropdown' | 'multiselect' | 'paragraph' | 'address' | 'date';
  is_required: boolean;
  options: string[];
  placeholder: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  service_id: string;
  form_data: Record<string, unknown>;
  selected_addons: string[];
  total_amount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'read' | 'responded';
  created_at: string;
}

export interface StaticPage {
  id: string;
  page_key: string;
  title: string;
  content: string;
  updated_at: string;
}
