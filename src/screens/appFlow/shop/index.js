import { View, Text, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Cards, Headers, Images, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import { appImages, colors, routes } from '../../../services'
import { Nav, SVG } from '../../../assets/svgs'
import { height, totalSize } from 'react-native-dimension'
import { ShopItems } from '../../../services/constants/dummyData'
import LinearGradient from 'react-native-linear-gradient'
import styles from './styles'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { getAllOfCollection } from '../../../backend/utility'


const Shop = ({ navigation }) => {

    const redux_Products = useSelector(state => state.shopProducts)

    const [shopProducts, setShopProducts] = useState(redux_Products)

    useEffect(() => {
        setShopProducts(redux_Products)
    }, [redux_Products])

    const renderShopItems = ({ item }) => {
        let productDesc = item?.productDescription?.length > 40 ? item?.productDescription.substr(0, 2) + "..." : item?.productDescription
        return (
            <Cards.Products imageSource={{ uri: item?.productImages[0] }} title={item?.productName}
                description={productDesc} onPress={() => navigation.navigate(routes.productDetail, { productDetail: item })} />
        )
    }
    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Profile onPressLeft={() => navigation.openDrawer()} title={'SHOP'}
                        left={<Nav color={colors.iconColor5} />}
                        customerService onPressNotification={() => navigation.navigate(routes.notifications)} />
                    <Spacers.Spacer height={height(3)} />
                    <LinearGradient colors={colors.gradiant3} style={styles.gredientWrapper}>
                        <Wrappers.Primary style={styles.shopWrapper}>
                            <Wrappers.Row style={styles.rowWrapper}>
                                <Wrappers.Primary >
                                    <Texts.TinyTitle style={styles.cardTitle}>Go To Our Website</Texts.TinyTitle>
                                    <Spacers.Small />
                                    <Texts.Small style={styles.cardDescription}>Lorem ipsum dolor sit amet consectetur. Ut diam neque enim in velit. </Texts.Small>
                                    <Spacers.Small />
                                    <Buttons.ColoredSmall buttonStyle={styles.shopButton} textStyle={styles.shopButtonText} text={'Shop Now'} />
                                </Wrappers.Primary>
                                <Images.Primary resizeMode={'contain'} source={appImages.shop} size={totalSize(15)} />
                            </Wrappers.Row>
                        </Wrappers.Primary>
                    </LinearGradient>
                    <Spacers.Base />
                    <Texts.TinyTitle>We Offer</Texts.TinyTitle>
                    <Spacers.Small />
                    <FlatList contentContainerStyle={{}}
                        numColumns={2}
                        data={shopProducts}
                        renderItem={renderShopItems}
                        keyExtractor={item => item?.id}
                        showsHorizontalScrollIndicator={false}
                    />
                </Wrappers.Component>
                <Spacers.Spacer height={height(10)} />
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main>
    )
}

export default Shop