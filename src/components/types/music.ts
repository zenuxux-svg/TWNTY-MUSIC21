export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  duration: number;
  audioUrl?: string;
  source: 'catalog' | 'local';
};

export type Playlist = { id: string; name: string; trackIds: string[] };
