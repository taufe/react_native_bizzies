import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Buttons, Cards, Headers, Icons, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import styles from './styles'
import { colors, routes } from '../../../services'
import { height, totalSize, width } from 'react-native-dimension'
import { FlatList } from 'react-native'
import { goals } from '../../../services/constants/dummyData'
import Toast from 'react-native-root-toast'
import { useDispatch, useSelector } from 'react-redux'
import { saveData } from '../../../backend/utility'
import { user_setup } from '../../../redux/actions'

const Goals = ({ route, navigation }) => {
    const { navigate, replace } = navigation
    const { editProfile, user_info, } = route.params ?? '';

    const [goalAchievement, setGoalAchievment] = useState(goals)
    const [activeGoals, setActiveGoals] = useState('')
    const [loading, setLoading] = useState(false)
    const user_redux = useSelector(state => state.user)
    const [user, setUser] = useState(user_redux)

    const dispatch = useDispatch()
    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])


    const Validation = () => {
        if (activeGoals.length < 1) {
            return false
        } else return true
    }
    const handleContinue = () => {
        if (Validation()) {
            setLoading(true)
            let USER = {
                user_name: user?.user_name,
                email: user?.email,
                gender: user_info?.gender,
                height: user_info?.height,
                weight: user_info?.weight,
                date_of_birth: user_info?.date_of_birth,
                pre_existing_condition: user_info?.pre_existing_condition,
                workout_level: user_info?.activeWorkLevel?.title,
                goal: activeGoals?.title
            }
            if (editProfile) {
                setLoading(true)
                let updatedUser = {
                    ...user,
                    goal: activeGoals?.title
                }
                saveData('Users', user?.user_id, updatedUser).then(res => {
                    setLoading(false)
                    dispatch(user_setup(updatedUser))
                    navigation.goBack()
                })
            } else {
                console.log("userrr" , USER)
                saveData('Users', user?.user_id, USER).then(res => {
                    setLoading(false)
                    dispatch(user_setup(USER))
                    replace(routes.app)
                    // navigate(routes.subscription)
                }).catch(error=>{
                    console.log("this is error" , error)
                })
            }

        } else {
            Toast.show('Please choose your goal')
        }
    }

    const renderGoals = ({ item }) => {
        return (
            <Cards.Primary
                onPress={() => {
                    let goals = [...goalAchievement]
                    goals.map(e => {
                        if (e?.id == item?.id) {
                            e.isSelected = true
                            setActiveGoals(e)
                        } else {
                            e.isSelected = false
                        }
                    })
                    setGoalAchievment(goals)
                }}
                style={{ backgroundColor: item?.isSelected == true ? colors.primary : colors.appBgColor1, padding: totalSize(2), marginVertical: height(1.2), marginHorizontal: width(5) }}>
                <Wrappers.Row>
                    <Texts.Large style={{ color: item?.isSelected == true ? colors.appBgColor1 : colors.textColor3 }}>{item?.title}</Texts.Large>
                    <Icons.Primary iconColor={item?.isSelected == true ? colors.appBgColor1 : colors.textColor3} />
                </Wrappers.Row>
            </Cards.Primary >
        )
    }
    return (
        <Wrappers.Main >
            <ScrollViews.KeyboardAvoiding>
                <Spacers.Base />
                <Wrappers.Component>
                    <Headers.Primary title={'Goals'} />
                    <Spacers.Base />
                    {
                        editProfile == 'true' ??
                        <Texts.Medium style={styles.description}>Lorem ipsum dolor sit amet consectetur.</Texts.Medium>
                    }
                    <Spacers.Spacer height={height(3.5)} />
                    <Texts.TinyTitle>Your Goals?</Texts.TinyTitle>
                    <Spacers.Small />
                </Wrappers.Component>
                <FlatList
                    data={goals}
                    renderItem={renderGoals}
                    keyExtractor={item => item?.id}
                />
                <Spacers.DoubleBase />

                <Buttons.Colored isLoading={loading} onPress={handleContinue} text={editProfile == 'true' ? 'Save' : 'Continue'} />
                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
            </ScrollViews.KeyboardAvoiding>

        </Wrappers.Main >
    )
}

export default Goals