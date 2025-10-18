import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    help: {
        fontWeight: 'bold',
        color: colors.primary,
    },
    helpContainer: {
        position: 'absolute',
        bottom: height(3),
        right: width(6)
        // alignSelf: 'flex-end',

        // marginVertical: height(3), marginHorizontal: width(5)
    },

    buttonWrapper: {
        // width: width(90),
        bottom: height(10),
        left: 0,
        right: 0,

    },
    tick: {
        // alignSelf: 'center'
    },
    discription: {
        textAlign: 'center',
        lineHeight: 20,
        color: colors.textColor6
    },
    contentWrapper: {
        alignItems: 'center'
    }

})