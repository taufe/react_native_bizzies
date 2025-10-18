import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        position: 'absolute',
        bottom: height(3),
        right: width(6)
    },
    description: {
        textAlign: 'center',
        width: width(75),
        lineHeight: 20
    },
    contentWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    }
})