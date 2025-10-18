import { View, Text, } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Cards, Headers, Icons, Images, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import styles from './styles'
import { appImages, colors, routes } from '../../../services'
import { height, totalSize, width } from 'react-native-dimension'

const PaymentCompleted = ({ navigation }) => {
    const { navigate, replace } = navigation
    return (
        <Wrappers.Main statusBarColor={'transparent'} barStyle={'dark-content'}>
            <Spacers.Base />
            <Wrappers.Component style={styles.contentWrapper}>
                <Spacers.DoubleBase />
                <Spacers.Base />
                <Images.Primary size={totalSize(7)} style={styles.tick} source={appImages.tick} />
                <Spacers.Base />
                <Texts.TinyTitle>Payment Completed</Texts.TinyTitle>
                <Spacers.Base />
                <Texts.Medium style={styles.discription}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Blandit pretium amet sapien egestas pretium quisque sollicitudin dictumst.Lorem ipsum dolor sit amet,
                </Texts.Medium>
            </Wrappers.Component>
            <Wrappers.Absolute style={styles.buttonWrapper}>
                <Buttons.Colored onPress={() => replace(routes.app)} text={'Get Started'} />
            </Wrappers.Absolute>
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
        </Wrappers.Main >
    )
}

export default PaymentCompleted