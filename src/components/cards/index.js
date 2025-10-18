import React, { useRef, useState } from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { totalSize, width, height } from 'react-native-dimension';
import { Buttons, Icons, Images, Spacers, Texts, Wrappers } from '..';
import { appImages, colors } from '../../services';
import Video from 'react-native-video';
import { useReducer } from 'react';

export const Primary = ({ style, width, height, children, onPress }) => {
    return (
        <Wrappers.Card onPress={onPress} style={style} height={height} width={width}>
            {children}
        </Wrappers.Card>
    );
}

export const ListVideo = ({ details, title, duration, uri, videoSource, onPress, thumbnail }) => {
    return (
        <Wrappers.Card onPress={onPress} style={styles.listVideoWrapper}>
            <Video source={videoSource} />
            <Wrappers.RowBasic>
                <Wrappers.Primary style={{ justifyContent: 'center' }}>
                    <Images.SqareRound size={width(16)} source={thumbnail ? thumbnail : appImages.yoga} />
                    <Icons.Primary style={styles.playBtn} iconName={'play'} iconType={'evilicon'} iconSize={totalSize(4)} iconColor={colors.appBgColor1} />
                </Wrappers.Primary>

                <Spacers.Spacer width={width(2)} />
                <Wrappers.Primary style={styles.texts}>
                    <Texts.Regular>{title}</Texts.Regular>
                    <Texts.Small style={styles.details}>{details}</Texts.Small>
                    <Texts.Tiny style={styles.duration}>{duration}</Texts.Tiny>
                </Wrappers.Primary>
            </Wrappers.RowBasic>
        </Wrappers.Card>
    )
}

export const CategoryList = ({ title, discription, source, wrapperStyle, onPress,noOfClasses }) => {
    return (
        <TouchableOpacity  activeOpacity={1} onPress={onPress}>
            <Wrappers.Primary style={[styles.contentWrapper, wrapperStyle,]}>
                <Wrappers.Row>
                    <Wrappers.Primary>
                        <Texts.TinyTitle style={styles.categoryTitle}>{title}</Texts.TinyTitle>
                        <Spacers.Small />
                        <Texts.Medium style={styles.description}>{discription}</Texts.Medium>
                    </Wrappers.Primary>
                    <Wrappers.Primary >
                        <Images.Primary resizeMode={'contain'} style={styles.categoryImage} source={source} />
                    </Wrappers.Primary>
                </Wrappers.Row>
            </Wrappers.Primary>
            <Texts.Medium>{noOfClasses}</Texts.Medium>
        </TouchableOpacity>
    )
}

export const Products = ({ cardStyle, imageSource, title, description, onPress }) => {
    return (

        <Wrappers.Card style={[styles.productCard, cardStyle]}>
            <Images.Primary resizeMode={'contain'} size={totalSize(10)} style={styles.productImage} source={imageSource} />
            <Spacers.Small />
            <Texts.TinyTitle style={styles.productTitle}>{title}</Texts.TinyTitle>
            <Spacers.Tiny />
            <Texts.Small style={styles.productDescription}>{description}</Texts.Small>
            <Spacers.Tiny />
            <Buttons.ColoredSmall onPress={onPress} buttonStyle={styles.productBtn} textStyle={{ fontSize: totalSize(1.6), color: colors.appBgColor1 }} text={'View Detail'} />
        </Wrappers.Card>
    )
}

export const FavoriteVideos = ({ source, paused, favorite, onPressFav, onPressPlay, videoTitle, videoTime, onProgress, onEnd, iconName, iconType }) => {
    const videoRef = useRef()
    const [duration, setDuration] = useState(0);
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
      };
    return (
        <Wrappers.Primary style={styles.videoWrapper}>
            <Video
                ref={videoRef}
                source={source}
                style={styles.video}
                paused={paused}
                controls={false}
                resizeMode={'cover'}
                onLoad={(data) =>{
                    videoRef?.current?.seek(3)
                    setDuration(data.duration);
                } }
            // onEnd={onEnd}

            />
            <Wrappers.Absolute style={styles.favButton}>
                <Icons.Primary onPressIcon={onPressFav} iconName={favorite ? 'favorite' : 'favorite-border'} iconType={'material'}
                    iconColor={favorite ? colors.primary : colors.textColor3} />
            </Wrappers.Absolute>
            <Wrappers.Absolute style={styles.playBtnWrapper}>
                <Wrappers.Primary style={styles.playButton}>
                    <Icons.Primary
                        onPressIcon={onPressPlay}
                        // iconName={iconName}
                        // iconType={iconType}
                        iconName={paused ? 'play-outline' : 'pause'}
                        iconType={paused ? 'ionicon' : 'antdesign'}
                        iconColor={colors.appBgColor1} />
                </Wrappers.Primary>
            </Wrappers.Absolute>
            <Wrappers.Primary style={styles.videoContentWrapper}>
                <Wrappers.Row style={styles.rowWrapper}>
                    <Texts.Medium style={styles.videoTitle}>{videoTitle}</Texts.Medium>
                    <Texts.Small style={styles.videoTime}>{`${formatTime(duration)} mins`}</Texts.Small>
                    {/* <Texts.Small style={styles.videoTime}>{`${videoTime} mins`}</Texts.Small> */}
                </Wrappers.Row>
            </Wrappers.Primary>
        </Wrappers.Primary>
    )
}


const styles = StyleSheet.create({
    listVideoWrapper: {
        padding: width(2),
        marginVertical: 7,
        // margin: 7
    },
    texts: {
        height: width(16),
        justifyContent: 'space-around'
    },
    details: {
        color: colors.appTextColor7
    },
    duration: {
        color: colors.appTextColor7
    },
    playBtn: {
        position: 'absolute',
        left: 0,
        marginHorizontal: 10
    },

    // LIST CATEGORY
    contentWrapper: {
        backgroundColor: colors.bgColor11,
        height: height(22),
        borderRadius: 10,
        width: width(90),
        marginVertical: height(1)
    },
    categoryTitle: {
        color: colors.textColor8,
        marginLeft: width(3),
        marginTop: -height(7),
        // width: width(40),
    },
    description: {
        color: colors.textColor8,
        marginLeft: width(3),
        width: width(35),
        fontSize: totalSize(1.6),
        lineHeight: 18
    },
    categoryImage: {
        height: height(22),
        width: width(50),
        borderTopLeftRadius: totalSize(15),
        borderBottomLeftRadius: totalSize(15),
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
    },

    //PRODUCT
    productCard: {
        borderRadius: totalSize(1.2),
        width: width(42.5),
        padding: totalSize(1.5),
        marginVertical: totalSize(1),
        marginHorizontal: width(1.5),
        height:height(27)
    },
    productImage: {
        alignSelf: 'center'
    },
    productTitle: {
        color: colors.primary,
        fontSize: totalSize(1.5)
    },
    productDescription: {
        lineHeight: 17
    }, productBtn: {
        width: width(36),
        borderRadius: totalSize(1.2),
        backgroundColor: colors.primary
    },

    //FAVORITE VIDEOS
    video: {
        width: width(90),
        height: height(23),
        borderTopLeftRadius: totalSize(1.5),
        borderTopRightRadius: totalSize(1.5)
    },
    videoWrapper: {
        width: width(90),
        height: height(30),
        marginVertical: height(1)
    },
    videoContentWrapper: {
        backgroundColor: colors.primary,
        height: height(7),
        width: width(90),
        borderBottomEndRadius: totalSize(1.5),
        borderBottomStartRadius: totalSize(1.5),
        justifyContent: 'center',
    },
    rowWrapper: {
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
        alignItems: 'center',
    },
    playButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: totalSize(5),
        height: totalSize(5),
        borderRadius: totalSize(2.5),
        backgroundColor: colors.primary,
    },
    favButton: {
        right: 15,
        top: 15
    }
})