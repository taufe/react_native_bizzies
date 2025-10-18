import { StyleSheet } from 'react-native';
import { routes, appStyles, colors, fontFamily } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
   
title:{
    color:colors.textColor5
},
detail:{
    fontSize:totalSize(1.4),
    color:colors.appTextColor7,
    lineHeight:18,
    fontFamily:fontFamily.appTextMedium
},
button:{
    position:'absolute',
    bottom:10,
    left:0,
    right:0
}
})