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
        color: colors.textColor3
    },
    welcome: {
        alignSelf: 'center',
        color: colors.primary,
        fontSize: totalSize(3),
        fontFamily: 'Axiforma-Regular',
        letterSpacing: 0.7,
    },
    backArrow: {
        marginHorizontal: width(4)
    },
    bgCircle: {
        position: 'absolute',
        right: width(25),
        height: height(13),
        width: height(13),
        borderRadius: height(6.5),
        backgroundColor: colors.bgColor4,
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