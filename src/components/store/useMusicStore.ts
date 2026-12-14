import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { starterTracks } from '../data/tracks';
import { Playlist, Track } from '../types/music';
import { ThemeName } from '../theme/theme';

type MusicState = {
  tracks: Track[]; currentId: string | null; queue: string[]; favorites: string[];
  recent: string[]; playlists: Playlist[]; isPlaying: boolean; position: number;
  duration: number; repeat: boolean; shuffle: boolean; theme: ThemeName;
  setCurrent: (id: string, addRecent?: boolean) => void; togglePlay: () => void;
  setPlaying: (v: boolean) => void; setPosition: (v: number) => void;
  setDuration: (v: number) => void; next: () => void; previous: () => void;
  toggleFavorite: (id: string) => void; toggleRepeat: () => void; toggleShuffle: () => void;
  addToQueue: (id: string) => void; addTrack: (track: Track) => void;
  createPlaylist: (name: string) => void; toggleTheme: () => void;
};
export const useMusicStore = create<MusicState>()(persist((set, get) => ({
  tracks: starterTracks, currentId: null, queue: starterTracks.map(t=>t.id),
  favorites: [], recent: [], playlists: [{id:'liked', name:'My Favorites', trackIds:[]}],
  isPlaying:false, position:0, duration:0, repeat:false, shuffle:false, theme:'dark',
  setCurrent:(id, addRecent=true)=>set(s=>({currentId:id, position:0, isPlaying:true, recent:addRecent?[id,...s.recent.filter(x=>x!==id)].slice(0,30):s.recent})),
  togglePlay:()=>set(s=>({isPlaying:!s.isPlaying})),
  setPlaying:(v)=>set({isPlaying:v}), setPosition:(v)=>set({position:v}), setDuration:(v)=>set({duration:v}),
  next:()=>{const s=get(); if(!s.tracks.length)return; const idx=s.queue.indexOf(s.currentId||''); const next=s.shuffle?s.queue[Math.floor(Math.random()*s.queue.length)]:s.queue[(idx+1+s.queue.length)%s.queue.length]; if(next)s.setCurrent(next);},
  previous:()=>{const s=get(); if(s.position>3){set({position:0});return;} const idx=s.queue.indexOf(s.currentId||''); const prev=s.queue[(idx-1+s.queue.length)%s.queue.length]; if(prev)s.setCurrent(prev);},
  toggleFavorite:(id)=>set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]})),
  toggleRepeat:()=>set(s=>({repeat:!s.repeat})), toggleShuffle:()=>set(s=>({shuffle:!s.shuffle})),
  addToQueue:(id)=>set(s=>({queue:[...s.queue.filter(x=>x!==id),id]})),
  addTrack:(track)=>set(s=>({tracks:[track,...s.tracks],queue:[track.id,...s.queue]})),
  createPlaylist:(name)=>set(s=>({playlists:[...s.playlists,{id:Date.now().toString(),name,trackIds:[]}]})),
  toggleTheme:()=>set(s=>({theme:s.theme==='dark'?'light':'dark'}))
}), {name:'fikky-music-v1', storage:createJSONStorage(()=>AsyncStorage), partialize:(s)=>({tracks:s.tracks,currentId:s.currentId,queue:s.queue,favorites:s.favorites,recent:s.recent,playlists:s.playlists,repeat:s.repeat,shuffle:s.shuffle,theme:s.theme}) as MusicState}));
