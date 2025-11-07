import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { StaticPage as StaticPageType } from '../types';

interface StaticPageProps {
  pageKey: string;
}

export default function StaticPage({ pageKey }: StaticPageProps) {
  const [page, setPage] = useState<StaticPageType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPage();
  }, [pageKey]);

  const fetchPage = async () => {
    try {
      const { data, error } = await supabase
        .from('static_pages')
        .select('*')
        .eq('page_key', pageKey)
        .maybeSingle();

      if (error) throw error;
      if (data) setPage(data);
    } catch (error) {
      console.error('Error fetching page:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-center text-gray-600">Page not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">{page.title}</h1>
      <div className="prose prose-lg max-w-none">
        <p className="text-gray-700 whitespace-pre-wrap">{page.content}</p>
      </div>
    </div>
  );
}
