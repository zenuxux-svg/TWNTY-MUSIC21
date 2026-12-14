import { Track } from '../types/music';

// Artwork is remote visual metadata. Tracks without audioUrl are intentionally
// non-playable until a licensed stream or a local file is supplied.
export const starterTracks: Track[] = [
  { id:'t1', title:'Midnight Drive', artist:'FIKKY Selects', album:'After Hours', artwork:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800', duration:218, source:'catalog' },
  { id:'t2', title:'Blue Horizon', artist:'Nova June', album:'Open Skies', artwork:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800', duration:194, source:'catalog' },
  { id:'t3', title:'Neon Dreams', artist:'The Satellites', album:'Electric Bloom', artwork:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800', duration:232, source:'catalog' },
  { id:'t4', title:'Soft Focus', artist:'Arielle', album:'Slow Motion', artwork:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800', duration:205, source:'catalog' },
  { id:'t5', title:'Afterglow', artist:'Mira Sol', album:'Golden Hour', artwork:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800', duration:241, source:'catalog' },
  { id:'t6', title:'Weightless', artist:'Northbound', album:'Drift', artwork:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800', duration:187, source:'catalog' }
];

