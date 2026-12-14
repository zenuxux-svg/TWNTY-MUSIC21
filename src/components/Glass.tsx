import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useColors } from './useColors';
export function Glass({style, ...props}:ViewProps){
 const c=useColors();
 return <View {...props} style={[styles.base,{backgroundColor:c.glass,borderColor:c.line},style]} />;
}
const styles=StyleSheet.create({base:{borderWidth:1,borderRadius:22,overflow:'hidden'}});
