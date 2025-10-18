import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Headers, Icons, Lines, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components'
import { colors } from '../../../services'
import { recentSearches } from '../../../services/constants/dummyData'
import { height, totalSize, width } from 'react-native-dimension'
import { useSelector } from 'react-redux'
import Video from 'react-native-video'
import styles from './styles'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Search = () => {
    const [searches, setSearched] = useState(recentSearches)
    const [filteredVideos, setFilteredVideos] = useState('')
    const [searchQuery, setSearchedVideos] = useState([]);
    const video_redux = useSelector(state => state.videos)
    const [videos, setVideos] = useState(video_redux ?? []) 
    const [previousSearches, setPreviousSearches] = useState([])
    const [paused, setPaused] = useState(true);
    const videoRef = useRef()

    useEffect(() => {
        let changedData = video_redux?.map(res => { return { ...res, paused: true, } })
        setVideos(changedData)
      }, [video_redux])

    useEffect(() => {
        getPreviousSearches()
    }, [])

    const getPreviousSearches = async () => {
        try {
            const value = await AsyncStorage.getItem('previous_searches');
            if (value !== null) {
                let searches = JSON.parse(value);
                setPreviousSearches(searches)
            }
        } catch (error) {
            console.log('errrr', error);
        }
    }
    const removeSingleSearch = (item, index) => {
        const updatedSearches = [...previousSearches]
        updatedSearches.splice(index, 1)
        setPreviousSearches(updatedSearches)
        AsyncStorage.setItem('previous_searches', JSON.stringify(updatedSearches))
    }

    const renderPreviousSearches = ({ item, index }) => {
        return (
            <>
                <Spacers.Base />
                <Wrappers.Row style={{ marginVertical: height(0.7) }}>
                    <Texts.Medium onPress={() => FilteredVideo(item)}>{item}</Texts.Medium>
                    <Icons.Primary onPressIcon={() => removeSingleSearch(item, index)} iconSize={totalSize(2.2)} iconName={'close'} iconType={'antdesign'} />
                </Wrappers.Row>
            </>
        )
    }
    const FilteredVideo = (text) => {
        setFilteredVideos(text)
        let searchedVideo = videos?.filter(item => {
            const item_data = `${item?.category} || ${item?.title}`.toUpperCase()
            const searchedText = text.toUpperCase()
            return item_data.indexOf(searchedText) > -1
        })
        setSearchedVideos(searchedVideo)
    }

    const StorePreviousSearch = async (text) => {
        try {
            previousSearches.push(text)
            await AsyncStorage.setItem('previous_searches', JSON.stringify(previousSearches))
        } catch (e) {
            console.log('Error while clearing storing searches', e);
        }
    }
    const clear_recent_searches = async () => {
        try {
            await AsyncStorage.setItem('previous_searches', JSON.stringify([]))
        } catch (e) {
            console.log("Error clearing AsyncStorage:", e);
        }

    }

    const onPressPlayButton = (item) => {
        let paused = [...videos]
        paused.map(e => {
            if (e?.id == item?.id) {
                e.paused = !e.paused
            }
        })
        setPaused(paused)
        console.log(item?.paused);
    }
    const renderVideos = ({ item }) => {
        return (
            <Wrappers.Primary style={styles.videoWrapper}>
                <Video
                    ref={videoRef}
                    source={{ uri: item?.video_url }}
                    style={styles.video}
                    paused={item?.paused}
                    controls={false}
                    resizeMode={'cover'}
                    onLoad={() => videoRef?.current?.seek(3)}
                />
                <Wrappers.Primary style={styles.playButton}>
                    <Icons.Primary iconSize={totalSize(4)}
                        onPressIcon={() => onPressPlayButton(item)}
                        iconName={item?.paused ? 'play-circle' : 'pause-circle'} iconType={'feather'} iconColor={colors.appBgColor1} />
                </Wrappers.Primary>
            </Wrappers.Primary>
        )
    }

    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Primary title={'Search'} />
                    <Spacers.Base />
                </Wrappers.Component>
                <TextInputs.Search
                    value={filteredVideos}
                    onChangeText={(e) => {
                        FilteredVideo(e)
                    }}
                    onBlur={() => StorePreviousSearch(filteredVideos)}
                    iconName={'search'} placeholder={'Enter Video Title'} />
                <Spacers.Base />
                <Wrappers.Component>
                    {
                        previousSearches.length && !searchQuery.length ? (
                            <>
                                <Wrappers.Row>
                                    <Texts.Medium>Recent Search</Texts.Medium>
                                    <Texts.Small onPress={clear_recent_searches}>Clear All</Texts.Small>
                                </Wrappers.Row>
                                <Spacers.Base />
                                <Lines.Horizontal color={colors.bgColor7} />
                            </>
                        ) : null
                    }

                    <FlatList
                        data={filteredVideos ? searchQuery : previousSearches}
                        renderItem={filteredVideos ? renderVideos : renderPreviousSearches}
                        keyExtractor={item => item?.id} />

                </Wrappers.Component>
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main>
    )
}

export default Search