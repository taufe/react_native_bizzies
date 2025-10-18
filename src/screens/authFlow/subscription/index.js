import { View, Text, ImageBackground, ScrollView, Animated, Dimensions } from 'react-native'
import React, { useRef, useState } from 'react'
import { Buttons, Icons, Images, Lines, ScrollViews, Spacers, Texts, Wrappers } from '../../../components';
import { appImages, colors, routes } from '../../../services';
import { height, totalSize, } from 'react-native-dimension';
import styles from './styles';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const itemWidth = (width / 3) * 2;
const padding = (width - itemWidth) / 2;
const offset = itemWidth;
const gap = (width - itemWidth) / 4;


const subscriptions = [
    {
        id: 1,
        title: 'title 1',
        price: '12.99$',
        duration: 'Per Month'
    },
    {
        id: 2,
        title: 'title 2',
        price: '124.99$',
        duration: 'Per Year'
    },
    {
        id: 3,
        title: 'title 3',
        price: '60$',
        duration: 'Personal Fitness Advisor'
    },

]

const Item = (data, index, scrollX) => {
    const scale = scrollX.interpolate({
        inputRange: [-offset + index * offset, index * offset, offset + index * offset],
        outputRange: [0.75, 1, 0.75],
    });
    const navigation = useNavigation()

    return <Animated.View
        style={{
            height: height(40),
            width: width * 0.68,
            // height: itemWidth,
            // width: itemWidth,
            backgroundColor: colors.primary,
            borderRadius: totalSize(1.5),
            transform: [{ scale }]

        }}
    >
        <Wrappers.Primary style={styles.contentWrapper}>
            <Spacers.Base />

            <Texts.Medium style={styles.price}>{data?.price}</Texts.Medium>
            {index == 1 &&
                <Wrappers.Primary style={styles.discountCard}>
                    <Texts.Small style={styles.discountPrice}>20%</Texts.Small>
                </Wrappers.Primary>
            }
            <Texts.TinyTitle style={styles.duration}>{data?.duration}</Texts.TinyTitle>
            {index == 2 &&
                <Texts.Medium style={styles.price}>30min Session</Texts.Medium>
            }
            <Spacers.Base />
            <Lines.Horizontal />
            <Spacers.Base />
            <Icons.WithLeftText text={data?.title} />
            <Spacers.Small />
            <Icons.WithLeftText text={'Lorem ipsum dolor sit amet consectetur.'} />
            <Spacers.Small />
            <Icons.WithLeftText text={'Lorem ipsum dolor sit amet consectetur.'} />
            <Spacers.Small />
            <Texts.Medium style={styles.trial}>7 Day Free Trial</Texts.Medium>
            <Spacers.Base />
            <Buttons.ColoredSmall onPress={() => navigation.navigate(routes.paymentMethods)} buttonStyle={{ alignSelf: 'center', borderRadius: 25 }} text={'SELECT'} />
        </Wrappers.Primary>
    </Animated.View>
}


const Subscription = ({ navigation }) => {
    const scrollX = useRef(new Animated.Value(0)).current;


    return (
        <Wrappers.Main >
            <ScrollViews.KeyboardAvoiding>
                <ImageBackground resizeMode='stretch' source={appImages.loginBg} style={styles.loginBg}>
                    <Spacers.Small />
                    <Icons.Back onPress={() => navigation.goBack()} style={styles.backArrow} />
                    <Images.Primary size={totalSize(20)} resizeMode={'contain'} style={styles.logo} source={appImages.logo} />
                </ImageBackground>
                <Spacers.Base />
                <Texts.SmallTitle style={styles.welcome}>SUBSCRIPTION PLANS</Texts.SmallTitle>
                <Texts.Large style={styles.subscription}>Select Your Subscription Plan</Texts.Large>
                <Spacers.Spacer height={height(3.5)} />
                <ScrollView
                    horizontal
                    pagingEnabled
                    decelerationRate="fast"
                    contentContainerStyle={{
                        paddingHorizontal: padding,
                        alignItems: 'center',
                    }}
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={offset}
                    onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                        useNativeDriver: false,
                    })}>
                    {
                        subscriptions.map((data, index) => (
                            Item(data, index, scrollX)
                            // < Item key = { x.id } i = { i } scrollX = { scrollX } />
                        ))
                    }
                </ScrollView>
            </ScrollViews.KeyboardAvoiding>

        </Wrappers.Main>
    )
}

export default Subscription