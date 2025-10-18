import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({

    bgWrapper: {
        alignSelf: 'center',
        backgroundColor: colors.appBgColor1,
        elevation: 4,
        borderRadius: 5,
        marginVertical: 8
    },
    unSelected: {
        padding: 10,
        width: width(30)
    },
    selected: {
        elevation: 8,
        borderRadius: 5,
        backgroundColor: colors.primary,
        padding: 10,
        width: width(30)
    },
    title: {
        alignSelf: 'center',
    },
    contentWrapper: {
        backgroundColor: colors.bgColor11,
        height: height(22),
        borderRadius: 10,
        width: width(90),
    },
    categoryTitle: {
        color: colors.textColor8,
        marginLeft: width(3),
        marginTop: -height(5),
        // width: width(40),
    },
    description: {
        color: colors.textColor8,
        marginLeft: width(3),
        width: width(35),
        fontSize: totalSize(1.6)

    },
    categoryImage: {
        height: height(22),
        width: width(50),
        borderTopLeftRadius: totalSize(15),
        borderBottomLeftRadius: totalSize(15),
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,

    }
})