import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    description: {
        lineHeight: 20,
    }, help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        alignSelf: 'flex-end',
        marginVertical: height(3),
        marginHorizontal: width(6)
    },
    title: {
        fontFamily: 'Axiforma-SemiBold'
    }, subItems: {
        marginLeft: width(5)
    }
})