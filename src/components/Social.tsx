import React, { useState, useEffect } from 'react';
import { Play, Video } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SocialVideo {
  id: string;
  title: string;
  video_url: string;
  description: string | null;
  thumbnail_url: string | null;
  display_order: number;
}

const Social: React.FC = () => {
  const [videos, setVideos] = useState<SocialVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const { data, error } = await supabase
        .from('social_videos')
        .select('*')
        .eq('is_active', true) // adjust to match your column name
        .order('display_order', { ascending: true });

      if (error) throw error;
      setVideos(data || []);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const extractVideoId = (url: string) => {
    const shortMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortMatch) return shortMatch[1];
    const normalMatch = url.match(
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\\s]{11})/
    );
    return normalMatch ? normalMatch[1] : null;
  };

  const getEmbedUrl = (url: string) => {
    const videoId = extractVideoId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  const getThumbnailUrl = (video: SocialVideo) => {
    if (video.thumbnail_url) return video.thumbnail_url;
    const videoId = extractVideoId(video.video_url);
    return videoId
      ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
      : null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-1"></div>
          <p className="text-xs text-gray-600">Loading videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Social Videos
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto">
            Learn, explore, and get inspired with stories and tips.
          </p>
        </div>

        {videos.length === 0 ? (
          <div className="text-center py-12">
            <Video className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-base font-medium text-gray-900">
              No Videos Available
            </h3>
            <p className="text-sm text-gray-600">
              Check back later for new content!
            </p>
          </div>
        ) : (
          <>
            {/* Featured Video */}
            <div className="mb-8">
              <div className="rounded-xl overflow-hidden shadow bg-white">
                <div className="aspect-video">
                  <iframe
                    src={getEmbedUrl(videos[0].video_url)}
                    title={videos[0].title}
                    className="w-full h-full pointer-events-none"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
                    {videos[0].title}
                  </h2>
                  {videos[0].description && (
                    <p className="text-sm text-gray-600">
                      {videos[0].description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* More Videos */}
            {videos.length > 1 && (
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                  More Videos
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {videos.slice(1).map((video) => (
                    <div
                      key={video.id}
                      className="bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition hover:-translate-y-0.5 cursor-pointer flex flex-col"
                      onClick={() => console.log('Clicked video', video.id)}
                    >
                      <div
                        className="relative w-full"
                        style={{
                          aspectRatio: '9/16',
                          background: '#f3f4f6',
                          overflow: 'hidden',
                          height: '210px',
                          minHeight: '160px',
                          maxHeight: '250px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {getThumbnailUrl(video) ? (
                          <img
                            src={getThumbnailUrl(video)!}
                            alt={video.title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Video className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 flex items-center justify-center transition">
                          <div className="bg-white bg-opacity-80 rounded-full p-2 opacity-0 hover:opacity-100 transition">
                            <Play className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">
                          {video.title}
                        </h3>
                        {video.description && (
                          <p className="text-xs text-gray-600 line-clamp-2">
                            {video.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Social;
