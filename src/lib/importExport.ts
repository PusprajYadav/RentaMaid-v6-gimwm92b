import { supabase } from './supabase';
import {
  HomepageBanner,
  ServiceCategory,
  Service,
  AddonService,
  FormField,
  Booking,
  ContactSubmission,
  StaticPage
} from '../types/index';

export interface ExportData {
  version: string;
  exportDate: string;
  banners: HomepageBanner[];
  categories: ServiceCategory[];
  services: Service[];
  addons: AddonService[];
  formFields: FormField[];
  bookings: Booking[];
  contacts: ContactSubmission[];
  staticPages: StaticPage[];
}

export interface ImportResult {
  imported: {
    banners: number;
    categories: number;
    services: number;
    addons: number;
    formFields: number;
    bookings: number;
    contacts: number;
    staticPages: number;
  };
  skipped: {
    banners: number;
    categories: number;
    services: number;
    addons: number;
    formFields: number;
    bookings: number;
    contacts: number;
    staticPages: number;
  };
  errors: string[];
}

const CURRENT_VERSION = '1.0.0';

export async function exportAdminData(): Promise<ExportData> {
  try {
    const [
      { data: banners },
      { data: categories },
      { data: services },
      { data: addons },
      { data: formFields },
      { data: bookings },
      { data: contacts },
      { data: staticPages }
    ] = await Promise.all([
      supabase.from('homepage_banners').select('*'),
      supabase.from('service_categories').select('*'),
      supabase.from('services').select('*'),
      supabase.from('addon_services').select('*'),
      supabase.from('form_fields').select('*'),
      supabase.from('bookings').select('*'),
      supabase.from('contact_submissions').select('*'),
      supabase.from('static_pages').select('*')
    ]);

    return {
      version: CURRENT_VERSION,
      exportDate: new Date().toISOString(),
      banners: banners || [],
      categories: categories || [],
      services: services || [],
      addons: addons || [],
      formFields: formFields || [],
      bookings: bookings || [],
      contacts: contacts || [],
      staticPages: staticPages || []
    };
  } catch (error) {
    console.error('Export failed:', error);
    throw new Error('Failed to export admin data');
  }
}

async function itemExists(table: string, id: string): Promise<boolean> {
  const { data } = await supabase
    .from(table)
    .select('id')
    .eq('id', id)
    .maybeSingle();
  return !!data;
}

async function isDuplicate(table: string, item: any): Promise<boolean> {
  if (!item.name && !item.page_key && !item.field_name) {
    return false;
  }

  let query = supabase.from(table).select('id');

  if (item.name) {
    query = query.eq('name', item.name);
  } else if (item.page_key) {
    query = query.eq('page_key', item.page_key);
  } else if (item.field_name) {
    query = query.eq('field_name', item.field_name);
  }

  const { data } = await query.maybeSingle();
  return !!data;
}

export async function importAdminData(data: ExportData): Promise<ImportResult> {
  const result: ImportResult = {
    imported: {
      banners: 0,
      categories: 0,
      services: 0,
      addons: 0,
      formFields: 0,
      bookings: 0,
      contacts: 0,
      staticPages: 0
    },
    skipped: {
      banners: 0,
      categories: 0,
      services: 0,
      addons: 0,
      formFields: 0,
      bookings: 0,
      contacts: 0,
      staticPages: 0
    },
    errors: []
  };

  try {
    await importBanners(data.banners, result);
    await importCategories(data.categories, result);
    await importServices(data.services, result);
    await importAddons(data.addons, result);
    await importFormFields(data.formFields, result);
    await importBookings(data.bookings, result);
    await importContacts(data.contacts, result);
    await importStaticPages(data.staticPages, result);
  } catch (error) {
    result.errors.push(`Unexpected error during import: ${error}`);
  }

  return result;
}

async function importBanners(banners: HomepageBanner[], result: ImportResult) {
  for (const banner of banners) {
    try {
      const exists = await itemExists('homepage_banners', banner.id);
      if (exists) {
        result.skipped.banners++;
        continue;
      }

      const isDup = await isDuplicate('homepage_banners', { name: banner.title });
      if (isDup) {
        result.skipped.banners++;
        continue;
      }

      const { error } = await supabase
        .from('homepage_banners')
        .insert({
          id: banner.id,
          image_url: banner.image_url,
          title: banner.title,
          description: banner.description,
          is_active: banner.is_active,
          sort_order: banner.sort_order
        });

      if (error) throw error;
      result.imported.banners++;
    } catch (error) {
      result.errors.push(`Banner import error: ${error}`);
    }
  }
}

async function importCategories(categories: ServiceCategory[], result: ImportResult) {
  for (const category of categories) {
    try {
      const exists = await itemExists('service_categories', category.id);
      if (exists) {
        result.skipped.categories++;
        continue;
      }

      const isDup = await isDuplicate('service_categories', category);
      if (isDup) {
        result.skipped.categories++;
        continue;
      }

      const { error } = await supabase
        .from('service_categories')
        .insert({
          id: category.id,
          name: category.name,
          description: category.description,
          image_url: category.image_url,
          is_active: category.is_active,
          sort_order: category.sort_order
        });

      if (error) throw error;
      result.imported.categories++;
    } catch (error) {
      result.errors.push(`Category import error: ${error}`);
    }
  }
}

async function importServices(services: Service[], result: ImportResult) {
  for (const service of services) {
    try {
      const exists = await itemExists('services', service.id);
      if (exists) {
        result.skipped.services++;
        continue;
      }

      const isDup = await isDuplicate('services', service);
      if (isDup) {
        result.skipped.services++;
        continue;
      }

      const { error } = await supabase
        .from('services')
        .insert({
          id: service.id,
          name: service.name,
          short_description: service.short_description,
          full_description: service.full_description,
          price: service.price,
          monthly_fee: service.monthly_fee,
          setup_fee: service.setup_fee,
          main_image: service.main_image,
          features: service.features,
          benefits: service.benefits,
          gallery_images: service.gallery_images,
          category_id: service.category_id,
          is_active: service.is_active,
          sort_order: service.sort_order
        });

      if (error) throw error;
      result.imported.services++;
    } catch (error) {
      result.errors.push(`Service import error: ${error}`);
    }
  }
}

async function importAddons(addons: AddonService[], result: ImportResult) {
  for (const addon of addons) {
    try {
      const exists = await itemExists('addon_services', addon.id);
      if (exists) {
        result.skipped.addons++;
        continue;
      }

      const isDup = await isDuplicate('addon_services', addon);
      if (isDup) {
        result.skipped.addons++;
        continue;
      }

      const { error } = await supabase
        .from('addon_services')
        .insert({
          id: addon.id,
          name: addon.name,
          description: addon.description,
          price: addon.price,
          image_url: addon.image_url,
          is_active: addon.is_active,
          sort_order: addon.sort_order
        });

      if (error) throw error;
      result.imported.addons++;
    } catch (error) {
      result.errors.push(`Addon import error: ${error}`);
    }
  }
}

async function importFormFields(fields: FormField[], result: ImportResult) {
  for (const field of fields) {
    try {
      const exists = await itemExists('form_fields', field.id);
      if (exists) {
        result.skipped.formFields++;
        continue;
      }

      const isDup = await isDuplicate('form_fields', field);
      if (isDup) {
        result.skipped.formFields++;
        continue;
      }

      const { error } = await supabase
        .from('form_fields')
        .insert({
          id: field.id,
          field_name: field.field_name,
          field_label: field.field_label,
          field_type: field.field_type,
          is_required: field.is_required,
          options: field.options,
          placeholder: field.placeholder,
          sort_order: field.sort_order,
          is_active: field.is_active
        });

      if (error) throw error;
      result.imported.formFields++;
    } catch (error) {
      result.errors.push(`Form field import error: ${error}`);
    }
  }
}

async function importBookings(bookings: Booking[], result: ImportResult) {
  for (const booking of bookings) {
    try {
      const exists = await itemExists('bookings', booking.id);
      if (exists) {
        result.skipped.bookings++;
        continue;
      }

      const { error } = await supabase
        .from('bookings')
        .insert({
          id: booking.id,
          service_id: booking.service_id,
          form_data: booking.form_data,
          selected_addons: booking.selected_addons,
          total_amount: booking.total_amount,
          status: booking.status
        });

      if (error) throw error;
      result.imported.bookings++;
    } catch (error) {
      result.errors.push(`Booking import error: ${error}`);
    }
  }
}

async function importContacts(contacts: ContactSubmission[], result: ImportResult) {
  for (const contact of contacts) {
    try {
      const exists = await itemExists('contact_submissions', contact.id);
      if (exists) {
        result.skipped.contacts++;
        continue;
      }

      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          id: contact.id,
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          message: contact.message,
          status: contact.status
        });

      if (error) throw error;
      result.imported.contacts++;
    } catch (error) {
      result.errors.push(`Contact import error: ${error}`);
    }
  }
}

async function importStaticPages(pages: StaticPage[], result: ImportResult) {
  for (const page of pages) {
    try {
      const exists = await itemExists('static_pages', page.id);
      if (exists) {
        result.skipped.staticPages++;
        continue;
      }

      const isDup = await isDuplicate('static_pages', page);
      if (isDup) {
        result.skipped.staticPages++;
        continue;
      }

      const { error } = await supabase
        .from('static_pages')
        .insert({
          id: page.id,
          page_key: page.page_key,
          title: page.title,
          content: page.content
        });

      if (error) throw error;
      result.imported.staticPages++;
    } catch (error) {
      result.errors.push(`Static page import error: ${error}`);
    }
  }
}

export function downloadJSON(data: ExportData, filename: string = 'admin-export.json') {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function readJSONFile(file: File): Promise<ExportData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        resolve(data as ExportData);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
