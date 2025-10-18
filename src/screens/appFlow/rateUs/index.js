import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Buttons, Headers, Icons, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import styles from './styles'
import { colors } from '../../../services';
import { width, height } from 'react-native-dimension'
import { AirbnbRating } from 'react-native-ratings';
import { useDispatch, useSelector } from 'react-redux';
import { getData, saveData } from '../../../backend/utility';
import moment from 'moment';
import { RATING } from '../../../redux/types';
import { set_rating } from '../../../redux/actions'

const RateUs = ({ navigation }) => {
    const [ratingCount, setRatingCount] = useState(3)
    const [loading, setLoading] = useState(false)
    const user_redux = useSelector(state => state.user)
    const [user, setUser] = useState(user_redux)
    const dispatch = useDispatch()

    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])

    useEffect(() => {
        getRating()
    }, [])
    const getRating = () => {
        getData('Rating', user?.user_id).then(res => {
            setRatingCount(res?.rating_star)
        })
    }

    const handleSubmit = () => {
        setLoading(true)
        let Rating = {
            user: user,
            rating_star: ratingCount,
            date: Date.parse(new Date())
        }
        saveData('Rating', user?.user_id, Rating).then(e => {
            setLoading(false)
            navigation.goBack()
        })
    }
    return (
        <Wrappers.Main >
            <Wrappers.Component >
                <Spacers.Base />
                <Headers.Primary title={'RATE US'} />
                <Spacers.Spacer height={height(25)} />

                <Wrappers.Primary style={styles.contentWrapper}>

                    <Texts.TinyTitle>Your Opinion Matter To Us</Texts.TinyTitle>
                    <Spacers.Base />
                    <Texts.Medium style={styles.description}>
                        We Work super hard to make bizzies better for you, and would love to know; how would you rate our app
                    </Texts.Medium>
                    <Spacers.Spacer height={height(3)} />
                    <AirbnbRating
                        ratingCount={5}
                        defaultRating={ratingCount}
                        onFinishRating={(e) => setRatingCount(e)}
                        ratingBackgroundColor={colors.appBgColor1}
                        selectedColor={colors.starBg}
                        unSelectedColor={colors.borderColor2}
                        showRating={false}
                        size={35}
                    // starImage={appIcons.star}
                    />
                    <Spacers.Spacer height={height(3)} />

                    <Buttons.Colored isLoading={loading} onPress={handleSubmit} buttonStyle={{ width: width(35), borderRadius: 15, alignSelf: 'center' }} text={'Submit'} />
                    <Spacers.Base />
                    <Texts.Medium onPress={() => navigation.goBack()}>No Thanks</Texts.Medium>
                </Wrappers.Primary>

            </Wrappers.Component>
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
        </Wrappers.Main>
    )
}

export default RateUs