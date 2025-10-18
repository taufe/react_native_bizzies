import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    loginBg: {
        height: height(33),
        // marginTop: -height(2),
    },
    logo: {
        alignSelf: "center",
        marginTop: -height(2)
    },
    welcome: {
        alignSelf: 'center',
        color: colors.primary,
        fontSize: totalSize(2.7)
    },
    backArrow: {
        marginHorizontal: width(4)
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginHorizontal: width(6),
        fontWeight: 'bold',
        color: colors.primary,
        textDecorationLine: 'underline',
    },
    signup: {
        alignSelf: 'center',
        fontWeight: 'bold'
    },
    signup1: {
        fontWeight: 'bold',
        color: colors.primary,
        textDecorationLine: 'underline',
    },
    help: {
        fontWeight: 'bold',
        color: colors.primary,

    },
    helpContainer: {
        // position: 'absolute',
        // bottom: height(3),
        // right: width(5),
        alignSelf: 'flex-end',
        marginVertical: height(3), marginHorizontal: width(5)
    },
    bgCircle: {
        position: 'absolute',
        // bottom: height(47),
        // marginTop: height(-5),
        // top: height(-20),
        // left: 0,
        right: width(25),
        height: height(13),
        width: height(13),
        borderRadius: height(6.5),
        backgroundColor: colors.bgColor4,
        // zindex: -10
    },
    bgCircleHalf: {
        height: height(12),
        width: height(12),
        borderRadius: height(6),
        backgroundColor: colors.bgColor4,
        position: 'absolute',
        bottom: height(33),
        right: 0,
        marginRight: -width(16)
    },
})