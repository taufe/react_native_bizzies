import React, { useRef } from 'react'
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator, ImageBackground } from 'react-native'
import { Icon } from 'react-native-elements';
import { height, totalSize, width } from 'react-native-dimension';
import { colors, appStyles, sizes, appImages } from '../../services';
import * as Animatable from 'react-native-animatable'
import { Icons, Images, Spacers, Texts, Wrappers } from '..';
import { ScreenWrapper } from 'react-native-screen-wrapper'
import Video from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';


export const Main = ({ children, style, animation, barStyle, statusBarColor }) => {
    return (
        <ScreenWrapper
            style={{ flex: 1, backgroundColor: 'pink' }}
            barStyle={barStyle ? barStyle : 'light-content'} statusBarColor={statusBarColor ? statusBarColor : colors.primary}   >
            <Animatable.View animation={animation} style={[appStyles.mainContainer, style]}>
                {children}
            </Animatable.View>
        </ScreenWrapper>
    );
}
export const MainPrimary = ({ children, style, animation }) => {
    return (
        <Animatable.View animation={animation} style={[styles.mainWrapperPrimary, style]}>
            {children}
        </Animatable.View>
    );
}
export const ImageBackgroundWrapper = ({ children, style, source }) => {
    return (
        <ImageBackground resizeMode='contain' source={source} style={[appStyles.bgContainer, style]}>
            {children}
        </ImageBackground>
    );
}

export const Primary = ({ children, style, animation, flex, duration, iterationCount, direction }) => {
    return (
        <Animatable.View
            iterationCount={iterationCount}
            direction={direction}
            animation={animation}
            duration={duration} style={[{ flex: flex }, style]}>
            {children}
        </Animatable.View>
    );
}
export const Component = ({ children, style, animation }) => {
    return (
        <Animatable.View animation={animation} style={[appStyles.compContainer, styles.removerMarginVertical, style]}>
            {children}
        </Animatable.View>
    );
}

export const Row = ({ children, style, animation }) => {
    return (
        <Animatable.View animation={animation} style={[appStyles.rowCompContainer, styles.removerMarginVertical, style]}>
            {children}
        </Animatable.View>
    );
}
export const RowBasic = ({ children, style, animation }) => {
    return (
        <Animatable.View animation={animation} style={[appStyles.rowView, style]}>
            {children}
        </Animatable.View>
    );
}
export const Card = ({ children, style, animation, onPress }) => {
    return (
        <TouchableOpacity activeOpacity={1} onPress={onPress}>
            <Animatable.View animation={animation} style={[appStyles.cardView, { borderRadius: sizes.cardRadius }, style]}>
                {children}
            </Animatable.View>
        </TouchableOpacity>
    );
}
export const Absolute = ({ children, style, animation }) => {
    return (
        <Animatable.View animation={animation} style={[{ position: 'absolute', }, style]}>
            {children}
        </Animatable.View>
    );
}
export const ColoredWrapper = ({ style, children, ...props }) => {
    return (
        <TouchableOpacity
            style={[appStyles.coloredWrapper, style]}
            {...props}
        >
            {children}
        </TouchableOpacity>
    )
}
export const BorderedWrapper = ({ style, children, ...props }) => {
    return (
        <Animatable.View
            style={[appStyles.borderedWrapper, style]}
            {...props}
        >
            {children}
        </Animatable.View>
    )
}

export const Social = ({ children, style, animation, onPressGoogle, onPressFacebook, onPressApple , googleLoading }) => {
    return (
        <View
            style={{
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                // marginHorizontal: totalSize(12),
            }}>
            <TouchableOpacity activeOpacity={1} onPress={onPressGoogle}
                style={{
                    backgroundColor: colors.appBgColor1,
                    elevation: 3,
                    height: height(7),
                    width: height(7),
                    borderRadius: height(3.5),
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                     {googleLoading ? <ActivityIndicator size="small" /> :
                <Icons.Custom
                    style={{
                        alignSelf: 'center',
                        juctifyContent: 'center',
                        alignContent: 'center',
                        alignItem: 'center',
                    }}
                    size={30}
                    icon={appImages.google}
                />
                }
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={1} onPress={onPressFacebook}
                style={{
                    backgroundColor: colors.appBgColor1,
                    elevation: 3,
                    height: height(7),
                    width: height(7),
                    borderRadius: height(3.5),
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                <Icons.Custom
                    style={{
                        alignSelf: 'center',
                        juctifyContent: 'center',
                        alignContent: 'center',
                        alignItem: 'center',
                    }}
                    size={32}
                    icon={appImages.facebook}
                />
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={1} onPress={onPressApple}
                style={{
                    backgroundColor: colors.appBgColor1,
                    elevation: 3,
                    height: height(7),
                    width: height(7),
                    borderRadius: height(3.5),
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                <Icons.Custom
                    style={{
                        alignSelf: 'center',
                        juctifyContent: 'center',
                        alignContent: 'center',
                        alignItem: 'center',
                    }}
                    size={30}
                    icon={appImages.apple}
                />
            </TouchableOpacity>
        </View>
    );
};

export const DrawerList = ({ onPress, title }) => {
    return (
        <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={{ backgroundColor: colors.primary, height: height(7), borderRadius: totalSize(1.5), justifyContent: 'center', marginVertical: height(1) }}>
            <Wrappers.Row style={{ marginHorizontal: width(4) }}>
                <Texts.TinyTitle style={{ color: colors.appBgColor1 }}>{title}</Texts.TinyTitle>
                <Icons.Right />
            </Wrappers.Row>
        </TouchableOpacity>
    )
}
export const HomeCategories = ({ onPress, source, title, style }) => {
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[style, { marginHorizontal: width(1), width: width(25), alignItems: 'center' }]}>
            <Images.Primary source={source} size={totalSize(9)} style={{ borderRadius: 15 }} />
            <Spacers.Tiny />
            <Texts.Small style={{ fontSize: totalSize(1.55), fontFamily: 'Axiforma-SemiBold' }}>{title}</Texts.Small>
        </TouchableOpacity>
    )
}

export const VideoPicker = ({ source, title, paused, onPressPlay, style }) => {
    const videoRef = useRef()

    return (
        <Wrappers.Primary style={[style, { marginHorizontal: 5, position: 'relative', width: width(45), }]}>

            <Video
                ref={videoRef}
                source={source}
                style={{
                    width: width(45),
                    height: height(25), borderRadius: 20
                }}
                paused={paused}
                controls={false}
                resizeMode={'cover'}
                onLoad={() => videoRef?.current?.seek(3)}
            />

            <Wrappers.Row>
                <Wrappers.Primary style={{ position: 'absolute', bottom: height(1), left: width(2) }}>
                    <Texts.TinyTitle style={{ color: colors.appBgColor1, width: width(20), lineHeight: 20 }}>
                        {title}
                    </Texts.TinyTitle>
                </Wrappers.Primary>
                <Wrappers.Primary style={{ position: 'absolute', bottom: height(1), right: width(3), }}>
                    <Wrappers.Primary style={{ justifyContent: 'center', width: totalSize(4.5), height: totalSize(4.5), borderRadius: totalSize(2.25), backgroundColor: colors.primary }}>
                        <Icons.Primary onPressIcon={onPressPlay} iconName={paused ? 'play-outline' : 'pause'} iconType={paused ? 'ionicon' : 'antdesign'} iconColor={colors.appBgColor1} />
                    </Wrappers.Primary>
                </Wrappers.Primary>
            </Wrappers.Row>
        </Wrappers.Primary>
    )
}

const styles = StyleSheet.create({
    mainWrapperPrimary: {
        ...appStyles.mainContainer,
        backgroundColor: colors.appBgColor4
    },
    removerMarginVertical: {
        marginVertical: null
    },
})