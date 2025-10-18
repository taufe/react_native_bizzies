import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    question: {
        fontSize: totalSize(1.5),
    },
    answer: {
        lineHeight: 18,
        color: colors.iconColor1,
        width: width(80),
        marginTop: height(1)
    },
    card: {
        margin: totalSize(1),
        padding: totalSize(1.5),
        borderRadius: 12,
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