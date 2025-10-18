import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    videoWrapper: {
        width: width(90),
        height: height(22),
        // backgroundColor: colors.bgColor11,
        borderRadius: 20
    },
    classText: {
        fontSize: totalSize(1.5),
        color: colors.textColor2
    },
    discription: {
        color: colors.textColor2,
        fontSize: totalSize(1.65)
    },
    discription2: {
        fontSize: totalSize(1.6),
        color: colors.iconColor1,
        lineHeight: 20
    },
    card: {
        marginHorizontal: 0,
        marginVertical: 15
    },
    nextClassWrapper: {
        width: width(90),
        height: height(28),
        backgroundColor: colors.bgColor14,
        borderRadius: totalSize(1.5),
    },
    classImage: {
        height: height(20),
        width: width(90),
        borderTopLeftRadius: totalSize(1.5),
        borderTopRightRadius: totalSize(1.5),
    },
    classNumber: {
        marginLeft: width(3),
        fontSize: totalSize(1.45),
        color: colors.textColor8,
    },
    time: {
        marginLeft: width(3),
        color: colors.textColor8,
    },
    playButton: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center'
    }
})