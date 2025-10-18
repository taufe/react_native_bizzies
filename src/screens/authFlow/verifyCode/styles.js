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
    discription: {
        marginHorizontal: width(10),
        alignSelf: 'center',
        textAlign: 'center',
        color: colors.textColor3,
        lineHeight: 20,

    },
    welcome: {
        alignSelf: 'center',
        color: colors.primary,
        fontSize: totalSize(3),
        fontFamily: 'Axiforma-Regular',
        // letterSpacing: 0.7,
    },
    backArrow: {
        marginHorizontal: width(4)
    },
    cell: {
        width: width(14),
        height: height(7),
        lineHeight: height(7),
        // fontSize: totalSize(2),
        borderWidth: 1.2,
        borderRadius: totalSize(2),
        borderColor: colors.textColor2,
        textAlign: 'center',
        // marginHorizontal: width(4)

    },
    inputCode: {
        width: width(80),
        alignSelf: 'center'

    },
    focusCell: {
        borderColor: colors.primary,
    },
    send: {
        alignSelf: 'center',
        fontWeight: 'bold'
    },
    send1: {
        fontWeight: 'bold',
        color: colors.primary,
        textDecorationLine: 'underline'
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