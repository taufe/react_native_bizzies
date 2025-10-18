import { View, Text } from 'react-native'
import React from 'react'
import { Buttons, Headers, Icons, Images, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import { appImages, colors, routes } from '../../../services'
import styles from './styles'
import { height, totalSize, width } from 'react-native-dimension'
import Video from 'react-native-video'
import { useState } from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FlatList } from 'react-native-gesture-handler'
const JoinClass = ({ navigation, route }) => {
    const videos = route?.params?.videos || {}
    let redux_vedios = useSelector(state => state.videos)
    // const [vedios, setVedios] = useState(redux_vedios)
    const [paused, setPaused] = useState(true);
    const videoRef = useRef()
    const yourClasses = useState(route?.params?.videos?.videos)
    const [videoTitle, setVideoTitle] = useState(videos?.videos[0]?.title)
    const [videoSource, setVideoSource] = useState(videos?.videos[0]?.video_url)
    const [videoDescription, setVideoDescription] = useState(videos?.videos[0]?.description)

    // useEffect(() => {
    //     let filterCategories = redux_vedios?.filter(item => item?.category == route?.params?.videos?.category)
    //     setVedios(filterCategories)
    // }, [redux_vedios])

    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Profile title={videos?.className} customerService onPressNotification={() => navigation.navigate(routes.notifications)} />
                    <Spacers.Base />
                    <Texts.TinyTitle>{videoTitle}</Texts.TinyTitle>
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
                            onError={(err)=>{console.log(err)}}

                        />
                        <Wrappers.Absolute style={styles.playButton}>
                            <Icons.Primary iconSize={totalSize(4)} onPressIcon={() => setPaused(!paused)} iconName={paused ? 'play-circle' : 'pause-circle'} iconType={paused ? 'feather' : 'feather'} iconColor={colors.appBgColor1} />
                        </Wrappers.Absolute>
                    </Wrappers.Primary>
                    <Spacers.Small />
                    <Texts.TinyTitle style={styles.classText}>First Class</Texts.TinyTitle>
                    <Spacers.Base />
                    <Texts.TinyTitle style={styles.discription}>Discription</Texts.TinyTitle>
                    <Spacers.Base />
                    <Texts.Small style={styles.discription2}>
                        {videoDescription}
                    </Texts.Small>
                    <Spacers.Base />
                    {
                        videos?.videos?.length > 1 &&
                        <>
                            <Texts.TinyTitle style={styles.discription}>Next Class</Texts.TinyTitle>
                            <FlatList
                                data={videos?.videos}
                                renderItem={({ item, index }) => {
                                    return (
                                        <Wrappers.Card style={styles.card} onPress={() => {
                                            setVideoTitle(item?.title)
                                            setVideoSource(item?.video_url)
                                            setVideoDescription(item?.description)
                                        }}>
                                            <Wrappers.Primary style={styles.nextClassWrapper}>
                                                <Images.Primary resizeMode={'cover'} style={styles.classImage} source={{ uri: item?.video_thumbnail }} />
                                                <Spacers.Small />
                                                <Texts.TinyTitle style={styles.classNumber}>{item?.title}</Texts.TinyTitle>
                                                <Texts.Small style={styles.time}>30 mins</Texts.Small>
                                            </Wrappers.Primary>
                                        </Wrappers.Card>
                                    )
                                }}
                            />
                        </>
                    }


                </Wrappers.Component>

            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main >
    )
}

export default JoinClass