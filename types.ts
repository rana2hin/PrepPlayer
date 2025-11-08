export interface RawCsvItem {
  Path: string;
  Type: string;
  Name: string;
  ID: string;
  URL: string;
}

export interface Video {
  id: string;
  driveId: string;
  title: string;
  cleanTitle: string;
  folderPath: string;
  category: string;
  type: 'video' | 'other';
}

export interface PlaylistGroup {
  name: string;
  videos: Video[];
}