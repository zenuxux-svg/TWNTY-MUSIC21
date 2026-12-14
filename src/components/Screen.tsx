import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { useColors } from './useColors';
export function Screen({children}:React.PropsWithChildren){const c=useColors();return <View style={{flex:1,backgroundColor:c.bg}}><ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>{children}</ScrollView></View>}
const s=StyleSheet.create({content:{paddingHorizontal:20,paddingTop:16,paddingBottom:150,gap:18}});
