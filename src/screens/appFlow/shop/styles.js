import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    shopWrapper: {
        height: height(22),
        justifyContent: 'center'
    },
    gredientWrapper: {
        borderRadius: totalSize(2)
    },
    cardTitle: {
        color: colors.appBgColor1
    },
    rowWrapper: {
        marginHorizontal: width(3)
    },
    cardDescription: {
        width: width(45),
        color: colors.appBgColor1
    },
    shopButton: {
        width: width(33),
        borderRadius: totalSize(1.2)
    },
    shopButtonText: {
        fontSize: totalSize(1.5),
        fontFamily: 'Axiforma-SemiBold'
    }
})