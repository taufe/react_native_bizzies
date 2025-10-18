import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    height: {
        fontSize: totalSize(1.65)
    },
    heightUnit: {
        fontWeight: 'bold'
    },

    help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        alignSelf: 'flex-end',
        marginVertical: height(3), marginHorizontal: width(5)
    },
    dropDown: {
        opacity: 1,
        borderRadius: totalSize(1.5),
        borderWidth: 0,
        elevation: 5,
        marginVertical: 10,
        backgroundColor: colors.appBgColor1,
        padding: 15
    },
    line: {
        height: '100%',
        width: 2,
        backgroundColor: colors.bgColor5
    },
    dropDownIcon: {
        color: 'white',
        borderRadius: 5,
        backgroundColor: colors.primary
    }
})