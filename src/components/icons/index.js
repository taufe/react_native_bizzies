import React from 'react'
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native'
import { Icon } from 'react-native-elements';
import { height, totalSize, width } from 'react-native-dimension';
import { colors, appStyles, sizes, appIcons, fontFamily } from '../../services';
import * as Animatable from 'react-native-animatable';
import { Icons, Texts } from '..';
import BackArrow from '../../assets/svgs/backArrow.svg'

export const Back1 = ({ name, type, style, onPress, size }) => {
    return (
        <Icon
            name={name ? name : "chevron-back"}
            type={type ? type : "ionicon"}
            size={size ? size : totalSize(2.2)}
            //raised
            // reverse
            reverseColor={colors.appTextColor6}
            color={colors.textColor3}
            iconStyle={style}
            onPress={onPress}
        />
    );
}
export const Back = ({ style, onPress, size }) => {
    return (
        <TouchableOpacity style={style} onPress={onPress}>
            <BackArrow width={width(6)} />
        </TouchableOpacity>
        // <Icon
        //     name="ios-arrow-back"
        //     type="ionicon"
        //     size={size ? size : totalSize(2)}
        //     //raised
        //     reverse
        //     reverseColor={colors.appTextColor6}
        //     color={colors.appColor1}
        //     iconStyle={style}
        //     onPress={onPress}
        // />
    );
}
export const Right = ({ name, type, style, onPress, size }) => {
    return (
        <Icon
            name={name ? name : "right"}
            type={type ? type : "antdesign"}
            size={size ? size : totalSize(2.2)}
            //raised
            // reverse
            // reverseColor={colors.appTextColor6}
            color={colors.appBgColor1}
            iconStyle={style}
            onPress={onPress}
        />
    );
}
export const Button = ({ buttonStyle, onPress, shadow, shadowColored, iconSize, iconColor, iconName, iconType, buttonColor, buttonSize, customIcon, iconStyle, disabled }) => {
    const defaultButtonsize = totalSize(5)
    return (
        <TouchableOpacity activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled}
            style={
                [styles.IconButtonContainer,
                {
                    height: buttonSize ? buttonSize : defaultButtonsize,
                    width: buttonSize ? buttonSize : defaultButtonsize,
                    backgroundColor: buttonColor ? buttonColor : colors.primary
                },
                shadow ? appStyles.shadow : null,
                shadowColored ? appStyles.shadowColored : null,
                    buttonStyle]
            }
        >
            {
                customIcon ?
                    <Custom icon={customIcon} size={iconSize ? iconSize : totalSize(2)} color={iconColor} containerStyle={iconStyle} />
                    :
                    <Icon
                        name={iconName ? iconName : "heart"}
                        type={iconType ? iconType : "material-community"}
                        size={iconSize ? iconSize : sizes.icons.large}
                        color={iconColor ? iconColor : colors.appColor1}
                        iconStyl={iconStyle}
                    />
            }
        </TouchableOpacity>
    );
}
export const Custom = ({ icon, size, animation, duration, color, onPress }) => {
    const defaulSize = totalSize(5)
    return (
        <Animatable.View animation={animation} duration={duration}>
            <TouchableOpacity disabled={!onPress} onPress={onPress}>
                <Image
                    source={icon}
                    resizeMode="contain"
                    style={{ height: size ? size : defaulSize, width: size ? size : defaulSize, tintColor: color }}
                />
            </TouchableOpacity>
        </Animatable.View>
    );
}
export const Primary = ({ style, iconName, iconType, iconSize, iconColor, iconStyle, onPressIcon }) => {
    return (
        <TouchableOpacity style={style} activeOpacity={1} onPress={onPressIcon}>
            <Icon
                name={iconName ? iconName : "check-circle"}
                type={iconType ? iconType : "feather"}
                size={iconSize ? iconSize : sizes.icons.medium}
                color={iconColor ? iconColor : colors.iconColor1}
                iconStyl={iconStyle}
            />
        </TouchableOpacity>
    )
}


export const WithText = ({ref, text, containerStyle, title, customIcon, onPress, tintColor, iconName, iconType, iconSize, textStyle, titleStyle, direction, iconStyle, button }) => {
    return (
        <TouchableOpacity ref={ref} activeOpacity={1} onPress={onPress} style={[{ flexDirection: direction ? direction : 'row', alignItems: 'center', }, containerStyle]}>
            <View style={direction === 'column' ? { marginVertical: height(1.5) } : { marginHorizontal: width(2) }}>
                {
                    title ?
                        <Text style={[appStyles.textRegular, { color: tintColor ? tintColor : colors.appTextColor1, fontFamily: FontFamily.appTextBold, marginBottom: 5 }, titleStyle]}>{title}</Text>
                        :
                        null
                }
                <Texts.Small style={[{ color: tintColor ? tintColor : colors.appTextColor1, }, textStyle]}>{text}</Texts.Small>
            </View>

            {
                customIcon ?
                    <Custom icon={customIcon} size={iconSize ? iconSize : totalSize(2)} color={tintColor} />
                    :
                    button ?
                        <Icons.Button customIcon={appIcons.book} iconSize={totalSize(3)} buttonStyle={{ height: height(6), width: height(6), borderRadius: height(3), backgroundColor: colors.TextColor1 }} />
                        :
                        <Icon name={iconName ? iconName : 'help-with-circle'} type={iconType ? iconType : 'entypo'} size={iconSize ? iconSize : totalSize(1.8)} color={tintColor ? tintColor : colors.primary} iconStyle={iconStyle} />

            }

        </TouchableOpacity>
    );
}

export const WithLeftText = ({ text, containerStyle, title, customIcon, onPress, tintColor, iconName, iconType, iconSize, textStyle, titleStyle, direction, iconStyle, button }) => {
    return (
        <TouchableOpacity activeOpacity={1} onPress={onPress} style={[{ flexDirection: direction ? direction : 'row', alignItems: 'center', }, containerStyle]}>
            {
                customIcon ?
                    <Custom icon={customIcon} size={iconSize ? iconSize : totalSize(2)} color={tintColor} />
                    :
                    button ?
                        <Icons.Button customIcon={appIcons.book} iconSize={totalSize(3)} buttonStyle={{ height: height(6), width: height(6), borderRadius: height(3), backgroundColor: colors.TextColor1 }} />
                        :
                        <Icon name={iconName ? iconName : 'checkcircle'} type={iconType ? iconType : 'antdesign'} size={iconSize ? iconSize : totalSize(1.8)} color={tintColor ? tintColor : colors.appBgColor1} iconStyle={iconStyle} />

            }
            <View style={direction === 'column' ? { marginVertical: height(1.5) } : { marginHorizontal: width(3) }}>
                {
                    title ?
                        <Text style={[appStyles.textRegular, { color: tintColor ? tintColor : colors.appTextColor1, fontFamily: fontFamily.appTextBold, marginBottom: 5 }, titleStyle]}>{title}</Text>
                        :
                        null
                }
                <Texts.Small style={[{ color: tintColor ? tintColor : colors.appBgColor1, }, textStyle]}>{text}</Texts.Small>
            </View>



        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    IconButtonContainer: {
        height: totalSize(5),
        width: totalSize(5),
        backgroundColor: colors.appColor1,
        borderRadius: 10,
        ...appStyles.center,
        //  ...appStyles.shadow
    }
})