import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        alignSelf: 'flex-end',
        marginVertical: height(3),
        marginHorizontal: width(6)
    },
    description: {
        alignSelf: 'center',
        textAlign: 'center',
        width: width(75),
        lineHeight: 20
    },

})