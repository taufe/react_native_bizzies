import { View, Text, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import { Cards, Headers, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import { Nav, SVG } from '../../../assets/svgs'
import { height, width } from 'react-native-dimension';
import VideoPlayer from 'react-native-video-controls';
import { useState } from 'react';
import styles from './styles';
import { appImages, colors, routes } from '../../../services';
import { useSelector } from 'react-redux';

const Videos = ({ navigation, route }) => {

    let redux_vedios = useSelector(state => state.videos)
    const [vedios, setVedios] = useState(redux_vedios)
    const item = route?.params?.item || redux_vedios[0] || {}
    const [currentVideo, setCurrentVideo] = useState(item)
    const user_redux = useSelector(state => state.user)
    const [user, setUser] = useState(user_redux)

    const [fullScreen, setFullScreen] = useState(false)
    const video_redux = useSelector(state => state?.videos)

    useEffect(() => {
        setUser(user_redux)
      }, [user_redux])

    useEffect(() => {
        let filterCategories = redux_vedios?.filter(i => i?.category == item.category && i.videoPurpose == user?.goal)
        setVedios(filterCategories)
    }, [redux_vedios])

    const renderRelatedVideos = ({ item }) => {
        return (
            <Cards.ListVideo
                title={item?.title}
                details={item?.description}
                duration={item?.duration}
                thumbnail={{ uri: item?.video_thumbnail }}
                onPress={() => {
                    setCurrentVideo(item)
                }}
            />
        )
    }
    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Spacers.Base />
                <Wrappers.Component>
                    <Headers.Profile title={item?.category} customerService
                        onPressLeft={() => navigation.openDrawer()}
                        left={<Nav color={colors.iconColor5} />}
                        onPressNotification={() => navigation.navigate(routes.notifications)}
                    />
                    <Spacers.Base />
                    <Spacers.Small />
                    <Texts.TinyTitle>{currentVideo?.title}</Texts.TinyTitle>
                    <Spacers.Base />
                </Wrappers.Component>
                <VideoPlayer
                    source={{ uri: currentVideo?.video_url }}
                    videoStyle={fullScreen ? styles.fullScreenVideo : styles.video}
                    style={fullScreen ? styles.fullScreenVideoContainer : styles.videoContainer}
                    toggleResizeModeOnFullscreen={true}
                    onEnterFullscreen={() => setFullScreen(true)}
                    onExitFullscreen={() => setFullScreen(false)}
                    seekColor={colors.primary}
                    disableBack={true}
                    disableVolume={true}
                    onError={(err)=>{console.log('ERR',err)}}
                    
                />
                <Wrappers.Component>
                    <Spacers.Base />
                    <Texts.TinyTitle>Related Videos</Texts.TinyTitle>
                    <Spacers.Base />
                </Wrappers.Component>

                <FlatList
                    data={vedios}
                    // data={videos}
                    renderItem={renderRelatedVideos}
                    keyExtractor={item => item?.id} />

                <Spacers.Spacer height={height(12)} />
            </ScrollViews.KeyboardAvoiding>

        </Wrappers.Main>
    )
}

export default Videos