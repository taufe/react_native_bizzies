import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    videoWrapper: {
        height: height(30),
        borderRadius: totalSize(1.5),
    },
    video: {
        height: height(30),
        borderRadius: totalSize(1.5),
    },
    videoContainer: {
        height: height(30),
        borderRadius: totalSize(1.5),
        marginHorizontal: width(5)
    },
    fullScreenVideo: {
        height: height(80),
        width: width(100),
        borderRadius: totalSize(1.5),
    },
    fullScreenVideoContainer: {
        height: height(80),
        width: width(90),
        marginHorizontal: width(5),
        borderRadius: totalSize(1.5),
    }
})