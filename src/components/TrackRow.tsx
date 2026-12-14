import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Track } from '../types/music';
import { useColors } from './useColors';
import { useMusicStore } from '../store/useMusicStore';
export function TrackRow({track,onMore}: {track:Track;onMore?:()=>void}){
 const c=useColors(); const setCurrent=useMusicStore(s=>s.setCurrent); const current=useMusicStore(s=>s.currentId===track.id);
 return <Pressable onPress={()=>setCurrent(track.id)} style={styles.row}>
  <Image source={{uri:track.artwork}} style={styles.art}/>
  <View style={{flex:1}}><Text numberOfLines={1} style={[styles.title,{color:c.text}]}>{track.title}</Text><Text numberOfLines={1} style={{color:c.muted,fontSize:12,marginTop:4}}>{track.artist} · {track.album}</Text></View>
  <Text style={{color:current?c.accent:c.muted,fontSize:12}}>{current?'NOW':'•••'}</Text>
 </Pressable>
}
const styles=StyleSheet.create({row:{flexDirection:'row',alignItems:'center',gap:13,paddingVertical:9},art:{width:52,height:52,borderRadius:13,backgroundColor:'#242938'},title:{fontSize:14,fontWeight:'700'}});
