import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    description: {
        color: colors.iconColor1
    }, button: {
        marginRight: width(5),
        height: height(5),
        width: height(5),
        borderRadius: height(2.5)
    }
})