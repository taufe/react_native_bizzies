import { View, Text } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Buttons, Headers, Icons, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import { colors, routes } from '../../../services'
import styles from './styles'
import { height, totalSize, width } from 'react-native-dimension'
import Video from 'react-native-video'
import { saveData, addToArray } from '../../../backend/utility'
import { useDispatch, useSelector } from 'react-redux'
import { setExploreClasses, setYourClasses } from '../../../redux/actions'
import Toast from 'react-native-root-toast'

const YourClasses = ({ navigation, route }) => {
    const classes = route?.params?.classes ?? ''
    const categories = route?.params?.categories || {}
    const activeCategory = route?.params?.activeCategory ?? ''
    const [paused, setPaused] = useState(true);
    const user_redux = useSelector(state => state?.user)
    let explore_classes_redux = useSelector(state => state?.explore_classes)
    const [user, setUser] = useState(user_redux)
    const [explore_classes, set_explore_classes] = useState(explore_classes_redux)
    const [videoSource, setVideoSource] = useState(classes?.videos[0]?.video_url)
    const videoRef = useRef()
    const dispatch = useDispatch()
    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])

    useEffect(() => {
        set_explore_classes(explore_classes)
    }, [explore_classes_redux])

    let alreadyJoined =  classes?.joinedMembers?.find(i => i?.user_id == user?.user_id)
    console.log('alreadyJoined',alreadyJoined);
    const handleJoinClass = () => {
        let joinedUser = {
            email: user?.email ?? '',
            user_name: user?.user_name ?? '',
            user_id: user?.user_id ?? '',
            profile: user?.profile ?? ''
        }

        let newArray = explore_classes?.filter(item => item?._id !== classes?._id)
        classes.joinedMembers.push(joinedUser)
        newArray.push(classes)
        dispatch(setExploreClasses(newArray))
        addToArray('Classes', classes?._id, 'joinedMembers', joinedUser)
        navigation.navigate(routes?.categories, { isActive: true, categories: categories })
        // activeCategory == 'Explore' ? Toast.show('You have joined this class,Go to my classes and start watching videos') : navigation.navigate(routes.joinClass, { videos: classes })
    }
    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Profile title={classes?.className} customerService onPressNotification={() => navigation.navigate(routes.notifications)} />
                    <Spacers.Base />
                    <Texts.TinyTitle>{classes.videos[0]?.title}</Texts.TinyTitle>
                    <Spacers.Base />
                    <Wrappers.Primary style={styles.videoWrapper}>
                        <Video
                            ref={videoRef}
                            source={{ uri: videoSource }}
                            style={{
                                width: width(90),
                                height: height(22), borderRadius: 20
                            }}
                            paused={paused}
                            controls={false}
                            resizeMode={'cover'}
                            onLoad={() => videoRef?.current?.seek(3)}

                        />
                        <Wrappers.Absolute style={styles.playButton}>
                            <Icons.Primary iconSize={totalSize(4)} onPressIcon={() => setPaused(!paused)} iconName={paused ? 'play-circle' : 'pause-circle'} iconType={paused ? 'feather' : 'feather'} iconColor={colors.appBgColor1} />
                        </Wrappers.Absolute>
                    </Wrappers.Primary>
                    <Spacers.Small />
                    <Texts.TinyTitle style={styles.classText}>Class Introduction</Texts.TinyTitle>
                    <Spacers.Base />
                    <Texts.TinyTitle style={styles.discription}>Discription</Texts.TinyTitle>
                    <Spacers.Base />
                    <Texts.Small style={styles.discription2}>
                        {classes?.classDescription}
                    </Texts.Small>
                    <Spacers.Spacer height={height(20)} />
                </Wrappers.Component>
                {
                  !alreadyJoined && <Buttons.Colored text={'Join Class'} onPress={handleJoinClass} />
                }
                
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main >
    )
}

export default YourClasses