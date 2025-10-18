import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    onBoardingImages: {
        marginTop: -height(3),
        width: '100%',
        height: height(60),
    },
    welcomeText: {
        color: colors.textColor2,
        marginTop:10
    },
    contentWrapper: {
        alignItems: 'center'
    },
    lastIndex: {
        color: colors.textColor5
    },
    title: {
        color: colors.textColor5,
        fontFamily: 'Axiforma-SemiBold'
    },
    discription: {
        color: colors.textColor3,
        textAlign: 'center',
        textTransform: 'capitalize',
        lineHeight: 20,
        width: width(80)
    },
    skipText: {
        position: 'absolute',
        bottom: height(6),
        left: width(5),
        color: colors.textColor4,
        textDecorationLine: 'underline',
    },
    rowWrapper: {
        position: 'absolute',
        bottom: height(5),
        right: width(5),
        height: totalSize(5),
        width: totalSize(5),
        borderRadius: totalSize(2.5),
        backgroundColor: colors.bgColor2,
        justifyContent: 'center'
    },
    backButton: {
        height: totalSize(5),
        width: totalSize(5),
        borderRadius: totalSize(2.5),
        backgroundColor: colors.bgColor2
    },
    bgCircle: {
        position: 'absolute',
        bottom: height(42),
        // left: 0,
        right: width(13),
        height: height(10),
        width: height(10),
        borderRadius: height(5),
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
    arrow: {
        alignSelf: 'center'
    },
    dots: {
        alignSelf: 'center',
        width: width(20),
        position: 'absolute',
        bottom: height(10)
    }
})