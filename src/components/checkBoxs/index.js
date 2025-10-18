import React, { useState } from 'react'
import { View, Text, Image, StyleSheet, } from 'react-native'
import { colors, sizes, appStyles, fontSize } from '../../services';
import { Icons, Texts } from '..';
import { CheckBox, Icon } from 'react-native-elements';
import { totalSize, width } from 'react-native-dimension';

export const Primary = ({ textStyle, containerStyle, text, checked, onPress }) => {
    const checkedIconName = 'checkbox-marked'
    const uncheckedIconName = 'checkbox-blank-outline'
    const checkboxIconType = 'material-community'
    const checkboxappIconsize = sizes.icons.medium
    const checkIconColor = colors.primary
    const uncheckIconColor = colors.iconColor1
    return (
        <Icons.WithLeftText
            text={text}
            iconName={checked ? checkedIconName : uncheckedIconName}
            iconType={checkboxIconType}
            iconSize={checkboxappIconsize}
            tintColor={checked ? checkIconColor : uncheckIconColor}
            onPress={onPress}
            textStyle={[styles.checkboxText, textStyle]}
            containerStyle={containerStyle}
        />
    );
}

export const RadioButton = ({ title, checked, onPress, titleStyle }) => {
    const [check, setCheck] = useState(false);

    return (
        <CheckBox
            checkedColor={colors.primary}
            uncheckedColor={colors.primary}
            size={totalSize(2.2)}
            containerStyle={{ backgroundColor: colors.appBgClr1, borderWidth: 0, }}
            title={<Texts.Large
                style={[{ marginLeft: width(2), color: colors.black, }, titleStyle]}>
                {title}
            </Texts.Large>}
            checkedIcon="dot-circle-o"
            uncheckedIcon="circle-o"
            // checked={check}
            // onPress={() => setCheck(!check)}
            checked={checked}

            onPress={onPress}

        />
    )
}

const styles = StyleSheet.create({
    checkboxText: {
        ...appStyles.textRegular,
        color: colors.iconColor1,
        fontWeight: 'bold',
        fontSize: totalSize(1.6)

        // ...appStyles.textGray
    }
})
