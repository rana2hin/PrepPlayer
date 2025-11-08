import React from 'react';
import { Video } from '../types';
import { NextIcon, PrevIcon } from './Icons';

interface VideoPlayerProps {
  video: Video | null;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onNext, onPrev, hasNext, hasPrev }) => {
  if (!video) {
    return (
      <div className="aspect-video w-full bg-gray-900 rounded-xl flex items-center justify-center border border-gray-800">
        <p className="text-gray-500">Select a video to start watching</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Video Container */}
      <div className="relative w-full rounded-xl overflow-hidden bg-gray-950 shadow-[0_0_40px_-15px_rgba(0,0,0,0.5)] border border-gray-800/50 aspect-[4/3] lg:aspect-video">
        <iframe
          src={`https://drive.google.com/file/d/${video.driveId}/preview`}
          className="absolute top-0 left-0 w-full h-full"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          // Removed 'allow-popups' to disable native popout if it was causing issues, though it might still be visible.
          // Re-add 'allow-popups' if you want the native button to function.
          sandbox="allow-same-origin allow-scripts allow-forms allow-presentation"
          title={video.cleanTitle}
        />
      </div>

      {/* Video Info & Controls */}
      <div className="mt-4 sm:mt-5 lg:mt-6 px-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-100 leading-tight line-clamp-2 mb-3">
              {video.cleanTitle}
            </h2>

             {/* Category Tag - Moved below title */}
             <div className="flex">
              <span className="px-2.5 py-0.5 inline-flex items-center text-xs font-medium rounded-full bg-brand/10 text-brand border border-brand/20 truncate">
                {video.category}
              </span>
            </div>
          </div>

          {/* Controls - aligned side-by-side with title */}
          <div className="flex items-center gap-3 shrink-0 pt-0.5">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className={`p-2.5 rounded-lg flex items-center justify-center transition-all duration-200 border ${
                !hasPrev
                  ? 'bg-gray-900/50 text-gray-600 border-gray-800/50 cursor-not-allowed'
                  : 'bg-gray-800 text-gray-200 border-gray-700 hover:bg-gray-700 hover:border-gray-600 hover:text-white active:scale-95'
              }`}
              aria-label="Previous video"
            >
              <PrevIcon className="w-5 h-5" />
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className={`p-2.5 rounded-lg flex items-center justify-center transition-all duration-200 border ${
                !hasNext
                  ? 'bg-gray-900/50 text-gray-600 border-gray-800/50 cursor-not-allowed'
                  : 'bg-gray-800 text-gray-200 border-gray-700 hover:bg-gray-700 hover:border-gray-600 hover:text-white active:scale-95'
              }`}
              aria-label="Next video"
            >
              <NextIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;