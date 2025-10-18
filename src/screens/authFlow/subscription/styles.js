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
    subscription: {
        alignSelf: 'center',
        textAlign: 'center'
    },
    scrollView: {
        paddingLeft: 50,
        paddingRight: 30,
        alignItems: 'center',
    },
    item: {
        height: height(30),
        width: width(75),
        backgroundColor: 'darkred',
        marginRight: 30,
        borderRadius: 10,
    },
    price: {
        alignSelf: 'center',
        alignSelf: 'center',
        color: colors.appBgColor1
    },
    contentWrapper: {
        marginHorizontal: width(3),
        // alignItems: 'center'
    },
    duration: {
        alignSelf: 'center',
        color: colors.appBgColor1
    },
    trial: {
        fontWeight: 'bold',
        alignSelf: 'center',
        textDecorationLine: 'underline',
    },
    discountCard: {
        position: 'absolute',
        right: 0,
        top: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.appBgColor1,
        height: height(4),
        width: width(15),
        borderRadius: totalSize(2)
    },
    discountPrice: {
        fontWeight: 'bold'
    }



})