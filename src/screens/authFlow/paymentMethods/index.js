import { View, Text, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Cards, CheckBoxes, Headers, Icons, Images, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import styles from './styles'
import { colors, routes } from '../../../services'
import { height, totalSize, width } from 'react-native-dimension'
import { Payments } from '../../../services/constants/dummyData'

const PaymentMethods = ({ navigation }) => {
    const { navigate } = navigation
    const [payment, setPayment] = useState(Payments)
    const [check, setCheck] = useState(false)


    const renderPayments = ({ item }) => {
        return (
            <Cards.Primary
                onPress={() => {
                    let payments = [...payment]
                    payments.map(e => {
                        if (e?.id == item?.id) {
                            e.isSelected = true
                        } else {
                            e.isSelected = false
                        }
                    })
                    setPayment(payments)
                }}
                style={{ backgroundColor: item?.isSelected == true ? colors.primary : colors.appBgColor1, padding: totalSize(2), marginVertical: height(1.2), marginHorizontal: 2 }}>
                <Wrappers.RowBasic>
                    <Images.Primary size={totalSize(3)} source={item?.image} />
                    <Texts.Large style={{ color: item?.isSelected == true ? colors.appBgColor1 : colors.textColor3, marginLeft: width(5) }}>{item?.title}</Texts.Large>
                </Wrappers.RowBasic>
            </Cards.Primary >
        )
    }
    return (
        <Wrappers.Main >
            <Spacers.Base />
            <Wrappers.Component>
                <Headers.Primary title={'PAYMENT METHOD'} />
                <Spacers.Base />
                <Texts.Medium style={styles.description}>Select your payment method</Texts.Medium>
                <Spacers.Spacer height={height(3.5)} />

                <FlatList
                    data={Payments}
                    renderItem={renderPayments}
                    keyExtractor={item => item?.id}
                />
                <Spacers.Base />
                <CheckBoxes.Primary containerStyle={{}} checked={check}
                    onPress={() => setCheck(!check)} text={'Agree terms and conditions'} />
            </Wrappers.Component>
            <Wrappers.Absolute style={styles.buttonWrapper}>
                <Buttons.Colored onPress={() => navigate(routes.paymentCompleted)} text={'Pay Now'} />
            </Wrappers.Absolute>
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
        </Wrappers.Main >
    )
}

export default PaymentMethods