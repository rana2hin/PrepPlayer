import React, { useState, useEffect } from 'react';
import { Video } from '../types';
import { PlayIcon, ChevronDownIcon, ChevronRightIcon } from './Icons';
import { groupVideosByCategory } from '../services/dataService';

interface PlaylistProps {
  videos: Video[];
  currentVideoId: string | null;
  onVideoSelect: (video: Video) => void;
}

const Playlist: React.FC<PlaylistProps> = ({ videos, currentVideoId, onVideoSelect }) => {
  const groups = React.useMemo(() => groupVideosByCategory(videos), [videos]);
  // State to track expanded groups. By default, expand the group containing the current video.
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  // Auto-expand the group containing the current video on load or change
  useEffect(() => {
    if (currentVideoId) {
      const currentGroup = groups.find(g => g.videos.some(v => v.id === currentVideoId));
      if (currentGroup) {
        setExpandedGroups(prev => new Set(prev).add(currentGroup.name));
      }
    } else if (groups.length > 0) {
       // Expand first group by default if nothing selected
       setExpandedGroups(new Set([groups[0].name]));
    }
  }, [currentVideoId, groups]);

  const toggleGroup = (groupName: string) => {
    setExpandedGroups(prev => {
      const next = new Set(prev);
      if (next.has(groupName)) {
        next.delete(groupName);
      } else {
        next.add(groupName);
      }
      return next;
    });
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden flex flex-col h-full max-h-[calc(100vh-120px)] lg:max-h-[calc(100vh-100px)]">
      <div className="p-4 border-b border-gray-800 bg-gray-900/50 backdrop-blur shrink-0 flex justify-between items-center sticky top-0 z-10">
        <h3 className="text-lg font-semibold text-gray-100">Course Content</h3>
        <span className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-800 rounded-full">
          {videos.length} videos
        </span>
      </div>

      <div className="overflow-y-auto scrollbar-thin flex-1 p-2 space-y-2">
        {groups.map(group => {
          const isExpanded = expandedGroups.has(group.name);
          const isActiveGroup = group.videos.some(v => v.id === currentVideoId);

          return (
            <div key={group.name} className="rounded-lg overflow-hidden">
              <button
                onClick={() => toggleGroup(group.name)}
                className={`w-full flex items-center justify-between p-3 text-left transition-colors duration-200 ${
                   isActiveGroup && !isExpanded ? 'bg-gray-800/50 text-gray-200' : 'hover:bg-gray-800 text-gray-300'
                } ${isExpanded ? 'bg-gray-800' : ''}`}
              >
                <span className="font-medium text-sm truncate pr-4">{group.name}</span>
                <span className="shrink-0 text-gray-500">
                  {isExpanded ? <ChevronDownIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />}
                </span>
              </button>

              {isExpanded && (
                <div className="bg-gray-950/30 py-1">
                  {group.videos.map((video, index) => {
                    const isActive = video.id === currentVideoId;
                    return (
                      <button
                        key={video.id}
                        onClick={() => onVideoSelect(video)}
                        className={`w-full text-left px-3 py-2.5 flex gap-3 items-start transition-all duration-200 border-l-2 ${
                          isActive
                            ? 'bg-brand/10 border-brand'
                            : 'border-transparent hover:bg-gray-800 hover:border-gray-700'
                        }`}
                      >
                        <div className="shrink-0 mt-0.5 text-gray-500">
                          {isActive ? (
                             <PlayIcon className="w-4 h-4 text-brand animate-pulse" />
                          ) : (
                            <span className="text-xs font-mono w-4 text-center inline-block opacity-50">
                              {index + 1}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className={`text-sm font-medium leading-tight truncate ${isActive ? 'text-brand' : 'text-gray-300'}`}>
                            {video.cleanTitle}
                          </p>
                          {/* Optional: Show duration if we had it, or type */}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Playlist;