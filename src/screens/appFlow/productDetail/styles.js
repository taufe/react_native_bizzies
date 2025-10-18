import { StyleSheet } from 'react-native';
import { routes, appStyles, colors } from '../../../services';
import { height, width, totalSize } from 'react-native-dimension';
export default StyleSheet.create({
    shopButton: {
        left: 0,
        right: 0,
        bottom: height(10),
    },
    productTitle: {
        color: colors.primary
    },
    description: {
        color: colors.iconColor1
    },
    reviews: {
        color: colors.iconColor1,
        fontFamily: 'Axiforma-SemiBold',
        fontSize: totalSize(1.6)
    },
    dotsWrapper: {
        alignSelf: 'center',
    },
    carousel: {
        // borderWidth: 2
    },
    dots: {
        width: totalSize(1.4),
        height: totalSize(1.4),
        borderRadius: totalSize(0.7),
        marginHorizontal: 5
    },
    productsImages: {
        alignSelf: 'center',
    },
    carouselCard: {
        marginHorizontal: 0,
        paddingVertical: height(1)
    }
})