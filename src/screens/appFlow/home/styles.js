import { StyleSheet } from 'react-native';
import { routes, appStyles, colors, fontFamily } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    title: {
        fontFamily: 'Axiforma-SemiBold'
    },
    mealBtn:{
        borderRadius:10,
        height:height(4.5),
        paddingHorizontal:10,
        marginHorizontal:0
    },
    mealText:{
        fontFamily:fontFamily.appTextRegular,
        fontSize:totalSize(1.3),

    },
    button:{
        position:'absolute',
        bottom:height(13),
        left:0,
        right:0
    }
})