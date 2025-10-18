import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Buttons, Cards, Headers, Icons, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import styles from './styles'
import { colors, routes } from '../../../services'
import { height, totalSize, width } from 'react-native-dimension'
import { FlatList } from 'react-native'
import { workOutLevels } from '../../../services/constants/dummyData'
import Toast from 'react-native-root-toast'
import { saveData } from '../../../backend/utility'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { user_setup } from '../../../redux/actions'


const Classes = ({ navigation, route }) => {
    const { navigate } = navigation
    const { editProfile, user_info } = route.params ?? '';
    const [workLevels, setWorkLevels] = useState(workOutLevels)
    const [activeWorkLevel, setActiveWorkLevel] = useState('')
    const [loading, setLoading] = useState(false)
    const user_redux = useSelector(state => state.user)
    const [user, setUser] = useState(user_redux)
    const dispatch = useDispatch()
    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])
    const renderClasses = ({ item }) => {
        return (
            <Cards.Primary
                onPress={() => {
                    let classes = [...workLevels]
                    classes.map(e => {
                        if (e?.id == item?.id) {
                            e.isSelected = true
                            setActiveWorkLevel(e)
                        } else {
                            e.isSelected = false
                        }
                    })
                    setWorkLevels(classes)
                }}
                style={{ backgroundColor: item?.isSelected == true ? colors.primary : colors.appBgColor1, padding: totalSize(2), marginVertical: height(1.2), marginHorizontal: width(5) }}>
                <Wrappers.Row>
                    <Texts.Large style={{ color: item?.isSelected == true ? colors.appBgColor1 : colors.textColor3 }}>{item?.title}</Texts.Large>
                    <Icons.Primary iconColor={item?.isSelected == true ? colors.appBgColor1 : colors.textColor3} />
                </Wrappers.Row>
            </Cards.Primary >
        )
    }
    const Validation = () => {
        // !activeWorkLevel ? setWrokLevelError('Please choose your workout levels') : setWrokLevelError('')
        if (activeWorkLevel.length < 1) {
            return false
        } else return true
    }

    const handleContinue = () => {
        if (Validation()) {
            let about_user = {
                ...user_info,
                activeWorkLevel
            }
            if (editProfile) {
                setLoading(true)
                let updatedUser = {
                    ...user,
                    workout_level: activeWorkLevel?.title
                }
                saveData('Users', user?.user_id, updatedUser).then(res => {
                    setLoading(false)
                    dispatch(user_setup(updatedUser))
                    navigation.goBack()
                })
            } else {
                navigate(routes.goals, { user_info: about_user })
            }
        } else {
            Toast.show('Please choose your workout levels')
        }
    }
    return (
        <Wrappers.Main >
            <Spacers.Base />
            <Wrappers.Component>
                <Headers.Primary title={'Classes'} />
                <Spacers.Base />
                {editProfile == 'true' ??

                    <Texts.Medium style={styles.description}>Lorem ipsum dolor sit amet consectetur.</Texts.Medium>
                }
                <Spacers.Spacer height={height(3.5)} />
                <Texts.TinyTitle>What is Your Workout Level?</Texts.TinyTitle>
                <Spacers.Base />
            </Wrappers.Component>
            <FlatList
                data={workOutLevels}
                renderItem={renderClasses}
                keyExtractor={item => item?.id}
            />
            <Spacers.DoubleBase />
            <Spacers.DoubleBase />
            <Spacers.DoubleBase />
            <Wrappers.Absolute style={styles.buttonWrapper}>
                <Buttons.Colored isLoading={loading} onPress={handleContinue} text={editProfile == 'true' ? 'Save' : 'Continue'} />
            </Wrappers.Absolute>
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
        </Wrappers.Main >
    )
}

export default Classes