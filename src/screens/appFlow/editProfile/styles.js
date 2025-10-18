import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        // position: 'absolute',
        // bottom: height(3),
        // right: width(6),
        alignSelf: 'flex-end',
        marginHorizontal: width(5)

    },
    profile: {
        alignSelf: 'center'
    },
    editIcon: {
        alignSelf: 'center',
        borderRadius: totalSize(5),
        marginTop: -height(3.5),
        left: width(7),
        height: height(3.5),
        width: height(3.5),
        borderRadius: height(1.75),
        elevation: 5,
        backgroundColor: colors.appBgColor1
    },
    userName: {
        color: colors.primary,
        alignSelf: 'center'
    },
    title: {
        fontSize: totalSize(1.6)
    },

})