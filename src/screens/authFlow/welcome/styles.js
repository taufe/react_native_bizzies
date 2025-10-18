import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    loginBg: {
        height: height(33),
        marginTop: -height(2),
        width: width(100)
    },
    logo: {
        alignSelf: "center",
        marginTop: height(5)
    },
    welcome: {
        fontFamily: 'Axiforma-SemiBoldItalic',
        alignSelf: 'center',
        color: colors.primary
    },
    discription: {
        alignSelf: 'center',
        textAlign: 'center',
        marginHorizontal: width(10),
        lineHeight: 25,
        color: colors.textColor3
    },
    help: {
        fontWeight: 'bold',
        color: colors.primary,

    },
    helpContainer: {
        position: 'absolute',
        bottom: height(3),
        right: width(5)
    },
    bgCircle: {
        position: 'absolute',
        bottom: height(47),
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

    content: {
        padding: 16,
        backgroundColor: colors.appBgColor1,
        borderRadius: 8,
        
    },
    arrow: {
        borderTopColor: colors.appBgColor1,
    },
   
})