import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useMusicStore } from '../store/useMusicStore';
import { useColors } from './useColors';
import { useRouter } from 'expo-router';
export function MiniPlayer(){
 const c=useColors(); const router=useRouter(); const id=useMusicStore(s=>s.currentId); const track=useMusicStore(s=>s.tracks.find(t=>t.id===id)); const playing=useMusicStore(s=>s.isPlaying); const toggle=useMusicStore(s=>s.togglePlay);
 if(!track)return null;
 return <Pressable onPress={()=>router.push('/player')} style={[styles.wrap,{backgroundColor:c.surface,borderColor:c.line}]}>
  <Image source={{uri:track.artwork}} style={styles.art}/><View style={{flex:1}}><Text numberOfLines={1} style={{color:c.text,fontWeight:'700'}}>{track.title}</Text><Text style={{color:c.muted,fontSize:11}}>{track.artist}</Text></View>
  <Pressable onPress={e=>{e.stopPropagation();toggle();}} hitSlop={12}><Text style={{color:c.text,fontSize:20}}>{playing?'Ⅱ':'▶'}</Text></Pressable>
 </Pressable>
}
const styles=StyleSheet.create({wrap:{height:64,borderRadius:20,borderWidth:1,flexDirection:'row',alignItems:'center',paddingHorizontal:10,gap:11},art:{width:42,height:42,borderRadius:11}});
