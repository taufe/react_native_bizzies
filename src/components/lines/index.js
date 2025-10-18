import React from 'react'
import { View, } from 'react-native'
import { width } from 'react-native-dimension';
import { Texts, Wrappers } from '..';
import { colors } from '../../services';

export const Horizontal = ({ style, height, color }) => {
    return (
        <View style={[{ height: height ? height : 0.5, backgroundColor: color ? color : colors.bgColor6 }, style]} />
    );
}

export const Horizontal1 = ({ style, text, textStyle }) => {
    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} >
            <View style={{
                backgroundColor: colors.textColor3,
                height: 1,
                width: width(28),
                marginLeft: width(7)
            }} />
            <Texts.Small style={textStyle}>{text}</Texts.Small>
            <View style={{
                backgroundColor: colors.textColor3,
                height: 1,
                marginRight: width(7),

                width: width(28)

            }} />

        </View>
    );
}