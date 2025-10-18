import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    inputValue: {
        color: colors.textColor2,
        fontSize: totalSize(1.7),
        fontFamily: 'Axiforma-Regular'
    },
    help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        position: 'absolute',
        bottom: height(3),
        right: width(6)

    },
})