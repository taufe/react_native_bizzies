import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { Cards, Headers, Icons, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import Video from 'react-native-video'
import { totalSize, height, width } from 'react-native-dimension'
import { colors } from '../../../services'
import { useState } from 'react'
import styles from './styles'
import { favoriteVideos } from '../../../services/constants/dummyData'
import { useDispatch, useSelector } from 'react-redux'
import { FAVORITE_VIDEOS } from '../../../redux/types'
import { set_favorite_videos } from '../../../redux/actions'
import { addToArray, saveData } from '../../../backend/utility'

const Favorite = () => {
    const [paused, setPaused] = useState(false)
    const [favorite, setFavorite] = useState(false)
    const [favoriteVideo, setFavoriteVideo] = useState([])
    const user_redux = useSelector(state => state?.user)
    const [user, setUser] = useState(user_redux)
    const video_redux = useSelector(state => state?.videos)
    const [videos, setVideos] = useState(video_redux ?? [])


    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])

    useEffect(() => {
        let changedData = video_redux?.map(res => { return { ...res, paused: true, } })
        setVideos(changedData)
    }, [video_redux])

    const handleFavorites = async (item, index) => {
        let favorite_Videos = [...videos]
        let target = favorite_Videos[index]
        let favorites = target.Favorites ?? []
        if (isLiked(item)) {
            let filtered = favorites?.filter(res => { return res != user?.user_id })
            target.Favorites = filtered
            favorite_Videos[index] = target
            setVideos(favorite_Videos)
            saveData('Videos', item?._id, { Favorites: filtered })
        } else {
            favorites.push(user?.user_id)
            target.Favorites = favorites
            favorite_Videos[index] = target
            setVideos(favorite_Videos)
            addToArray('Videos', item?._id, 'Favorites', user?.user_id)
        }
        // setFavoriteVideo(favorite_Videos)
        dispatch(set_favorite_videos(favorite_Videos))
    }

    const dispatch = useDispatch()
    const isLiked = (data) => {
        let temp = data?.Favorites?.find(res => res == user?.user_id)
        if (temp) return true
        else return false
    }

    // console.log(videos);

    const renderFavorites = ({ item, index }) => {
        return (
            <Cards.FavoriteVideos
                favorite={isLiked(item)}
                onPressFav={() => handleFavorites(item, index)}
                onPressPlay={() => {
                    let paused = [...videos]
                    paused.map(e => {
                        if (e?._id == item?._id) {
                            e.paused = !e.paused
                        }
                    })
                    setFavoriteVideo(paused)
                }}
                paused={item?.paused}
                source={{ uri: item?.video_url }}
                videoTitle={item?.title}

            />
        )
    }

    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Primary title={'FAVORITE'} />
                    <Spacers.Base />

                    <FlatList
                        data={videos}
                        // data={favoriteVideos}
                        renderItem={renderFavorites}
                        keyExtractor={item => item?._id}
                    />

                </Wrappers.Component>
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main>
    )
}

export default Favorite