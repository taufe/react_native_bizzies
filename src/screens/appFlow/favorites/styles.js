import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    video: {
        width: width(90),
        height: height(23),
        borderTopLeftRadius: totalSize(1.5),
        borderTopRightRadius: totalSize(1.5)
    },
    videoWrapper: {
        width: width(90),
        height: height(30),
    },
    videoContentWrapper: {
        backgroundColor: colors.primary,
        height: height(7),
        width: width(90),
        borderBottomEndRadius: totalSize(1.5),
        borderBottomStartRadius: totalSize(1.5),
        justifyContent: 'center',

    }, rowWrapper: {
        marginHorizontal: width(3),
    },
    videoTitle: {
        color: colors.appBgColor1,
        fontFamily: 'Axiforma-Medium'
    },
    videoTime: {
        color: colors.appBgColor1,
        fontFamily: 'Axiforma-Medium'
    },
    playBtnWrapper: {
        position: 'absolute',
        top: height(8),
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: 'center'
    },
    playButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: totalSize(5),
        height: totalSize(5),
        borderRadius: totalSize(2.5),
        backgroundColor: colors.primary
    },
    favButton: {
        right: 15,
        top: 15
    }
})