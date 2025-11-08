import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header';
import VideoPlayer from './components/VideoPlayer';
import Playlist from './components/Playlist';
import UpNext from './components/UpNext';
import { getVideos } from './services/dataService';
import { Video } from './types';

const App = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState<number>(0);

  // Load videos on mount
  useEffect(() => {
    const loadedVideos = getVideos();
    setVideos(loadedVideos);
    // Optional: Recover last played video from localStorage here
  }, []);

  const currentVideo = useMemo(() => videos[currentVideoIndex] || null, [videos, currentVideoIndex]);

  const handleNext = useCallback(() => {
    if (currentVideoIndex < videos.length - 1) {
      setCurrentVideoIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentVideoIndex, videos.length]);

  const handlePrev = useCallback(() => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex(prev => prev - 1);
    }
  }, [currentVideoIndex]);

  const handleVideoSelect = useCallback((video: Video) => {
    const index = videos.findIndex(v => v.id === video.id);
    if (index !== -1) {
      setCurrentVideoIndex(index);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [videos]);

  // Get next 3 videos for "Up Next" section
  const upNextVideos = useMemo(() => {
    return videos.slice(currentVideoIndex + 1, currentVideoIndex + 4);
  }, [videos, currentVideoIndex]);

  return (
    <>
      <Header />
      <main className="max-w-[1800px] mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 flex-1 flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Left Column: Player & Up Next */}
        <div className="flex-1 min-w-0 flex flex-col">
          <VideoPlayer
            video={currentVideo}
            onNext={handleNext}
            onPrev={handlePrev}
            hasNext={currentVideoIndex < videos.length - 1}
            hasPrev={currentVideoIndex > 0}
          />
          
          {/* Show Up Next below video on all screens */}
          <UpNext videos={upNextVideos} onVideoSelect={handleVideoSelect} />
        </div>

        {/* Right Column: Playlist Sidebar */}
        <div className="w-[96%] mx-auto lg:mx-0 lg:w-[400px] xl:w-[450px] shrink-0 lg:sticky lg:top-[80px] self-start">
           <Playlist
             videos={videos}
             currentVideoId={currentVideo?.id || null}
             onVideoSelect={handleVideoSelect}
           />
        </div>
      </main>
    </>
  );
};

export default App;