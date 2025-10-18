import React from 'react'
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput, Switch } from 'react-native'
import { Icon } from 'react-native-elements';
import { height, totalSize, width } from 'react-native-dimension';
import { colors, appStyles, sizes } from '../../services';
import { Spacers, Texts, Wrappers } from '..';
const Colored = ({ iconName, iconType, onPressIcon, placeholder, onFocus, onBlur, onChangeText, secureTextEntry, value, containerStyle, borderColor, error, inputStyle, editable }) => {
    return (
        <TouchableOpacity activeOpacity={1}>

            <View style={[appStyles.inputContainerColored, {
                borderRadius: 18,
                backgroundColor: colors.appBgColor1, borderColor: borderColor ? colors.borderColor1 : null, borderWidth: borderColor ? 2 : 0,
            }, appStyles.shadow, containerStyle]}>

                <Wrappers.RowBasic style={{ flex: 1, marginHorizontal: width(2), justifyContent: 'space-between', borderRadius: 18, }}>
                    <TextInput
                        editable={editable}
                        onChangeText={onChangeText}
                        value={value}
                        placeholder={placeholder}
                        placeholderTextColor={colors.textColor2}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        secureTextEntry={secureTextEntry}
                        style={[appStyles.inputField, { fontSize: totalSize(1.4), borderRadius: 18, color: colors.textColor2, width: width(75), height: height(6), paddingHorizontal: sizes.marginHorizontal / 2 }, inputStyle]}
                    />
                    {
                        iconName ?
                            <View style={{ marginLeft: sizes.marginHorizontal / 2 }}>
                                <Icon name={iconName} type={iconType} onPress={onPressIcon} size={totalSize(2.5)} color={colors.borderColor1} iconStyle={{ marginRight: width(3), }} />
                            </View>
                            :
                            null
                    }
                </Wrappers.RowBasic>
            </View>
            {
                error ? (
                    <Wrappers.Primary animation="shake">
                        <Spacers.Tiny />
                        <Texts.Small style={[{ color: colors.snow, textAlign: 'left', marginHorizontal: width(5) }]}>
                            {`⚠ ${error}`}
                        </Texts.Small>
                    </Wrappers.Primary>
                ) : null
            }

        </TouchableOpacity >

    );
}
const Search = ({ onPress, onPressInput, iconName, iconType, onPressIcon, placeholder, onFocus, onBlur, onChangeText, secureTextEntry, value, containerStyle, editable, }) => {
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPressInput}>

            <View style={[appStyles.inputContainerColored, {
                borderRadius: 50,
                backgroundColor: colors.appBgColor1, borderColor: colors.borderColor1, borderWidth: 1
            }, containerStyle]}>

                <Wrappers.RowBasic style={{ flex: 1, marginHorizontal: width(2), justifyContent: 'space-between' }}>
                    {
                        iconName ?
                            <View style={{ marginLeft: sizes.marginHorizontal / 2 }}>
                                <Icon name={iconName ? iconName : 'search'} type={iconType} onPress={onPressIcon} size={totalSize(2.5)} color={colors.iconColor1} iconStyle={{}} />
                            </View>
                            :
                            null
                    }

                    <TextInput
                        editable={editable}
                        onChangeText={onChangeText}
                        value={value}
                        placeholder={placeholder}
                        placeholderTextColor={colors.iconColor1}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        cursorColor={colors.primary}
                        secureTextEntry={secureTextEntry}
                        style={[appStyles.inputField, { width: width(75), height: height(6), paddingHorizontal: sizes.marginHorizontal / 2, fontFamily: 'Axiforma-Medium' }]}
                    />
                </Wrappers.RowBasic>
            </View>
        </TouchableOpacity>

    );
}
const Bordered = ({ iconName, iconType, placeholder, placeholderTextColor, onFocus, onChangeText, secureTextEntry, value, containerStyle, inputStyle, editable, error }) => {
    return (
        <>
            <View style={[appStyles.inputContainerBorderd, {
                borderRadius: sizes.inputRadius,
                borderWidth: 1,
                borderColor: colors.borderColor1
            }, containerStyle]}>
                {
                    iconName ?
                        <View style={{ marginLeft: sizes.marginHorizontal / 2 }}>
                            <Icon name={iconName} type={iconType} size={totalSize(2.5)} color={colors.appColor1} iconStyle={{}} />
                        </View>
                        :
                        null
                }
                <View style={{ flex: 1 }}>
                    <TextInput
                        editable={editable}
                        onChangeText={onChangeText}
                        value={value}
                        placeholder={placeholder}
                        onFocus={onFocus}
                        placeholderTextColor={placeholderTextColor}
                        secureTextEntry={secureTextEntry}
                        style={[appStyles.inputField, { width: null, height: height(6), paddingHorizontal: sizes.marginHorizontal / 2, color: colors.textColor2, fontFamily: 'Axiforma-Regular' }, inputStyle]}
                    />
                </View>

            </View>
            {
                error ? (
                    <Wrappers.Primary animation="shake">
                        <Spacers.Tiny />
                        <Texts.Small style={[{ color: colors.snow, textAlign: 'left', marginHorizontal: width(5) }]}>
                            {`⚠ ${error}`}
                        </Texts.Small>
                    </Wrappers.Primary>
                ) : null
            }
        </>
    );
}

export const ColoredwithLeftIcon = ({ iconName, iconType, onPressIcon, placeholder, onFocus, onBlur, onChangeText, secureTextEntry, value, containerStyle, borderColor, error, inputStyle, editable, onPress, notification, isEnabled, toggleSwitch, switchvalue, onSwitchValueChange }) => {
    return (
        <TouchableOpacity activeOpacity={1} onPress={onPress}>

            <View style={[appStyles.inputContainerColored, {
                borderRadius: 18,
                backgroundColor: colors.appBgColor1, borderColor: borderColor ? colors.borderColor1 : null, borderWidth: borderColor ? 2 : 0,
            }, appStyles.shadow, containerStyle]}>
                {
                    iconName ?
                        <View style={{ marginLeft: sizes.marginHorizontal / 2, backgroundColor: colors.primary, padding: 4, borderRadius: 5 }}>
                            <Icon name={iconName} type={iconType} onPress={onPressIcon} size={totalSize(1.5)} color={colors.appBgColor1} iconStyle={{}} />
                        </View>
                        :
                        null
                }
                <Wrappers.RowBasic style={{ flex: 1, marginHorizontal: width(2), justifyContent: 'space-between', borderRadius: 18, }}>
                    <TextInput
                        editable={editable}
                        onChangeText={onChangeText}
                        value={value}
                        placeholder={placeholder}
                        placeholderTextColor={colors.textColor2}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        secureTextEntry={secureTextEntry}
                        style={[appStyles.inputField, { fontSize: totalSize(1.4), borderRadius: 18, color: colors.textColor2, height: height(6), paddingHorizontal: sizes.marginHorizontal / 2 }, inputStyle]}
                    />
                    {notification ?
                        // <View style={{ flex: 1 }}>
                        <Switch
                            trackColor={{ false: '#767577', true: colors.primary }}
                            thumbColor={'#f4f3f4'}
                            onValueChange={onSwitchValueChange}
                            value={switchvalue}
                        />
                        // </View>
                        : null
                    }

                </Wrappers.RowBasic>
            </View>
            {
                error ? (
                    <Wrappers.Primary animation="shake">
                        <Spacers.Tiny />
                        <Texts.Small style={[{ color: colors.snow, textAlign: 'left', marginHorizontal: width(5) }]}>
                            {`⚠ ${error}`}
                        </Texts.Small>
                    </Wrappers.Primary>
                ) : null
            }

        </TouchableOpacity >

    );
}

export { Colored, Bordered, Search }