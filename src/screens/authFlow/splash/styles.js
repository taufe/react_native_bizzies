import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    container: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center'
    },
    contentWrapper: {
        alignItems: 'center',
    },
    logo: {
        // height: height(20),
        width: width(60)
    },
    discription: {
        color: colors.textColor1,
        textAlign: 'center',
        fontFamily: 'NotoSerifGeorgian-SemiBold',
        width: width(80),

    },

})