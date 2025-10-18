import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Buttons, Headers, Images, Spacers, Texts, Wrappers } from '../../../components';
import { colors, routes } from '../../../services';
import styles from './styles';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Carousel from 'react-native-reanimated-carousel';
import { productsImages } from '../../../services/constants/dummyData';
import { height, totalSize, width } from 'react-native-dimension';
import { useSelector } from 'react-redux';
const ProductDetail = ({ navigation, route }) => {


    const { productDetail } = route.params
    const [activeIndex, setActiveIndex] = useState(0);



    console.log("route?.params?.productDetail?.productsImages", route?.params?.productDetail?.productImages)
    return (
        <Wrappers.Main >
            <Wrappers.Component >
                <Spacers.Base />
                <Headers.Profile title={'PRODUCT DETAIL'} customerService onPressNotification={() => navigation.navigate(routes.notifications)} />
                <Spacers.Spacer height={height(4)} />
                <Wrappers.Card style={styles.carouselCard}>
                    <GestureHandlerRootView>
                        <Carousel
                            activeIndex={activeIndex}
                            onSnapToItem={index => setActiveIndex(index)}
                            style={styles.carousel}
                            loop
                            width={width(90)}
                            height={height(18)}
                            autoPlay={true}
                            autoPlayInterval={5000}
                            data={route?.params?.productDetail?.productImages}
                            scrollAnimationDuration={1000}
                            renderItem={({ item, index }) => {
                                console.log("item", item)
                                return (
                                    <Images.Primary style={styles.productsImages} resizeMode={'contain'} size={totalSize(13)} source={{ uri: item }} />
                                )
                            }}
                        />
                    </GestureHandlerRootView>
                    <Wrappers.RowBasic style={styles.dotsWrapper}>
                        {route?.params?.productDetail?.productImages.map((dot, index) => {
                            return (
                                <Wrappers.Primary key={index} style={[styles.dots, { backgroundColor: index === activeIndex ? colors.primary : colors.iconColor4, }]} />
                            )
                        })}
                    </Wrappers.RowBasic>

                </Wrappers.Card>
                <Spacers.Base />
                <Texts.TinyTitle style={styles.productTitle}>{productDetail?.title}</Texts.TinyTitle>
                <Spacers.Base />
                <Texts.TinyTitle style={styles.description}>Discription</Texts.TinyTitle>
                <Spacers.Small />
                <Texts.Small>{productDetail?.productDescription}</Texts.Small>
                <Spacers.Small />
                <Texts.TinyTitle style={styles.description}>Reviews</Texts.TinyTitle>
                <Spacers.Small />
                <Texts.Medium style={styles.reviews}>There Are No Review Yet</Texts.Medium>
            </Wrappers.Component>
            <Wrappers.Absolute style={styles.shopButton}>

                <Buttons.Colored text={'Shop Now'} />
            </Wrappers.Absolute>


        </Wrappers.Main>
    )
}

export default ProductDetail