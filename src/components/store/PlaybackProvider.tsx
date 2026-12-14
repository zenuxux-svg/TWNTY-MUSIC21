import React, { useEffect, useRef } from 'react';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { useMusicStore } from './useMusicStore';

export function PlaybackProvider({children}:React.PropsWithChildren){
 const sound=useRef<Audio.Sound|null>(null);
 const currentId=useMusicStore(s=>s.currentId);
 const tracks=useMusicStore(s=>s.tracks);
 const playing=useMusicStore(s=>s.isPlaying);
 const repeat=useMusicStore(s=>s.repeat);
 const setPlaying=useMusicStore(s=>s.setPlaying);
 const setPosition=useMusicStore(s=>s.setPosition);
 const setDuration=useMusicStore(s=>s.setDuration);
 const next=useMusicStore(s=>s.next);
 useEffect(()=>{Audio.setAudioModeAsync({playsInSilentModeIOS:true, staysActiveInBackground:false}).catch(()=>{});return()=>{sound.current?.unloadAsync().catch(()=>{});};},[]);
 useEffect(()=>{
  let active=true;
  const track=tracks.find(t=>t.id===currentId);
  async function load(){
   if(sound.current){await sound.current.unloadAsync().catch(()=>{});sound.current=null;}
   if(!track?.audioUrl){setPlaying(false);setPosition(0);return;}
   try{
    const {sound:loaded}=await Audio.Sound.createAsync({uri:track.audioUrl},{shouldPlay:true,progressUpdateIntervalMillis:500},(status:AVPlaybackStatus)=>{
      if(!status.isLoaded)return;
      setPosition(status.positionMillis/1000);setDuration((status.durationMillis||0)/1000);
      if(status.didJustFinish){if(repeat)loadedReplay();else next();}
    });
    if(!active){await loaded.unloadAsync();return;}
    sound.current=loaded;
   }catch(e){setPlaying(false);}
  }
  load();
  return()=>{active=false;};
 },[currentId]);
 async function loadedReplay(){await sound.current?.replayAsync().catch(()=>{});}
 useEffect(()=>{if(!sound.current)return; (playing?sound.current.playAsync():sound.current.pauseAsync()).catch(()=>{});},[playing]);
 useEffect(()=>{if(!sound.current)return;sound.current.setPositionAsync(0).catch(()=>{});},[repeat]);
 return <>{children}</>;
}
