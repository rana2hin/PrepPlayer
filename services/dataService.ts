import { Video, PlaylistGroup } from '../types';
import { RAW_CSV_DATA } from '../constants';

// Simple CSV parser that respects quoted fields primarily for the filenames that might contain commas.
const parseCSV = (text: string): string[][] => {
  const lines = text.trim().split('\n');
  return lines.map(line => {
    const values: string[] = [];
    let currentValue = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(currentValue.trim());
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue.trim());
    return values;
  });
};

export const getVideos = (): Video[] => {
  const rows = parseCSV(RAW_CSV_DATA);
  // Skip header row if it exists and matches expected format
  const startIndex = rows[0]?.[0] === 'Path' ? 1 : 0;

  const videos: Video[] = [];

  for (let i = startIndex; i < rows.length; i++) {
    const row = rows[i];
    if (row.length < 5) continue;

    const [path, type, name, id] = row;

    // Only process files, specifically MP4s for the video player
    if (type === 'File' && name.toLowerCase().endsWith('.mp4')) {
      // Extract a cleaner title by removing extension and potential leading numbers
      const cleanTitle = name.replace(/\.mp4$/i, '');
      
      // Extract a broad category from the path (e.g., "2. GRE Verbal")
      const pathParts = path.split('/');
      const category = pathParts.length > 1 ? pathParts[1] : pathParts[0] || 'Uncategorized';

      videos.push({
        id: id, // Use Drive ID as unique ID
        driveId: id,
        title: name,
        cleanTitle: cleanTitle,
        folderPath: path,
        category: category,
        type: 'video',
      });
    }
  }
  // Reverse the final array because the raw CSV data was provided in reverse order
  return videos.reverse();
};

export const groupVideosByCategory = (videos: Video[]): PlaylistGroup[] => {
  const groups: { [key: string]: Video[] } = {};
  
  videos.forEach(video => {
    // Use the immediate parent folder as the group name for better granularity
    const folders = video.folderPath.split('/');
    const groupName = folders[folders.length - 1] || 'Misc';
    
    if (!groups[groupName]) {
      groups[groupName] = [];
    }
    groups[groupName].push(video);
  });

  return Object.entries(groups).map(([name, videos]) => ({
    name,
    videos,
  }));
};