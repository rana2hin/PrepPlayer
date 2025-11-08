import React, { useState } from 'react';
import { Video } from '../types';
import { PlayIcon } from './Icons';

interface UpNextProps {
  videos: Video[];
  onVideoSelect: (video: Video) => void;
}

const UpNext: React.FC<UpNextProps> = ({ videos, onVideoSelect }) => {
  if (videos.length === 0) return null;

  return (
    <div className="mt-6">
       <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-3 px-1">
         Up Next
       </h3>
       <div className="space-y-2">
         {videos.map(video => (
           <VideoItem key={video.id} video={video} onVideoSelect={onVideoSelect} />
         ))}
       </div>
    </div>
  );
};

const VideoItem = ({ video, onVideoSelect }: { video: Video, onVideoSelect: (video: Video) => void }) => {
    const [imgError, setImgError] = useState(false);
    // Try to get a medium sized thumbnail (w500)
    const thumbnailUrl = `https://drive.google.com/thumbnail?id=${video.driveId}&sz=w500`;

    return (
        <button
            onClick={() => onVideoSelect(video)}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-900 border border-gray-800/50 hover:bg-gray-800 hover:border-gray-700 transition-all group text-left"
        >
            <div className="relative shrink-0 w-24 sm:w-32 aspect-video bg-gray-950 rounded-lg overflow-hidden border border-gray-800 flex items-center justify-center group-hover:border-gray-600 transition-colors">
                {!imgError ? (
                    <img
                        src={thumbnailUrl}
                        alt={video.cleanTitle}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-950 opacity-50"></div>
                )}
                {/* Overlay Play Icon - visible on hover or if image fails */}
                <div className={`absolute inset-0 flex items-center justify-center ${!imgError ? 'opacity-0 group-hover:opacity-100 bg-black/40' : 'opacity-100'} transition-opacity`}>
                    <PlayIcon className="w-8 h-8 text-white opacity-90 group-hover:scale-110 transition-transform" />
                </div>
            </div>
            <div className="min-w-0 flex-1 py-1">
                <p className="text-sm font-medium text-gray-200 line-clamp-2 group-hover:text-white transition-colors">
                    {video.cleanTitle}
                </p>
                <p className="text-xs text-gray-500 mt-1 truncate">
                    {video.folderPath.split('/').pop()}
                </p>
            </div>
        </button>
    );
};

export default UpNext;
