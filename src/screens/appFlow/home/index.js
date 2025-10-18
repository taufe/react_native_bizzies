import React, { useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { height, totalSize, width } from 'react-native-dimension';
import { Buttons, Headers, Icons, Images, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components';
import { appImages, colors, routes } from '../../../services';
import { videoCategories, dummyVideos } from '../../../services/constants/dummyData';
// import { videoCategories, videos } from '../../../services/constants/dummyData';
import styles from './styles';
import Video from 'react-native-video';
import { Text } from 'react-native';
import { Nav, SVG } from '../../../assets/svgs'
import { useSelector } from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import { firebase } from '@react-native-firebase/auth'
import { getCurrentUserId, saveData } from '../../../backend/utility';
import { NotificationsOpenNavigation } from '../../../services/helpingMethods';



const Home = ({ navigation }) => {
  const { navigate } = navigation
  const [profile, setProfile] = useState('')
  const user_redux = useSelector(state => state.user)
  const fav_videos_redux = useSelector(state => state?.favorite_videos)
  const video_redux = useSelector(state => state?.videos)
  const category_redux = useSelector(state => state?.categories)
  const [user, setUser] = useState(user_redux)
  const [videos, setVideos] = useState(video_redux ?? [])
  const [categories, setCategories] = useState(category_redux)
  const [fav_Videos, set_favorite_videos] = useState(fav_videos_redux)
  const [paused, setPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    setUser(user_redux)
  }, [user_redux])

  useEffect(() => {
    setCategories(category_redux)
  }, [category_redux])

  useEffect(() => {
    let changedData = video_redux.filter(res => res.videoPurpose === user.goal).map(res => {
      return { ...res, paused: true }
    })
    setVideos(changedData)
  }, [video_redux])


  async function requestUserPermission() {

    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      getFcmToken();
      messaging().subscribeToTopic('VideoNotification')
    } else {
      console.log('not enable permission');
    }
  }

  const getFcmToken = async () => {

    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      const token = await getCurrentUserId()
      if (token) {
        saveData('Users', token, { fcm_token: fcmToken })
      }
    } else {

    }
  }

  useEffect(() => {
    requestUserPermission()
  }, [])

  // Notifications Listner

  useEffect(() => {
    messaging().getInitialNotification().then(async remoteMessage => {

      NotificationsOpenNavigation(remoteMessage, navigate, user)
    })
  }, [])
  // when App is opened in backend 
  useEffect(() => {
    messaging().onNotificationOpenedApp(async remoteMessage => {
      NotificationsOpenNavigation(remoteMessage, navigate, user)
    })
  }, [])

  const renderVideos = ({ item }) => {
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate(routes.videos, { item: item })}>
        <Wrappers.VideoPicker
          source={{ uri: item?.video_url }}
          paused={item?.paused}
          title={item?.title}
          onPressPlay={() => {
            let paused = [...videos]
            paused.map(e => {
              if (e?._id == item?._id) {
                e.paused = !e.paused
              }
            })
            setPaused(paused)
          }}
        />
      </TouchableOpacity>
    )
  }

  const renderCategories = ({ item }) => {
    return (
      <Wrappers.HomeCategories style={{ marginLeft: item?.id == 1 ? width(3) : 0 }} onPress={() => navigation.navigate(routes.categories, { categories: item })}
        source={{ uri: item?.categoryImage }} title={item?.category} />
    )
  }

  return (
    <Wrappers.Main >
      <ScrollViews.KeyboardAvoiding>
        <Wrappers.Component>
          <Spacers.Base />
          <Headers.Profile onPressNotification={() => navigation.navigate(routes.notifications)}
            left={<Nav color={colors.iconColor5} />}
            onPressLeft={() => navigation.openDrawer()} customerService title={'HOME'} />
          <Spacers.Base />
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate(routes.profile)}>
            <Wrappers.Row >
            <Wrappers.RowBasic>
              <Images.Round source={!user?.profile ? appImages.dummyUser : { uri: profile?.path ?? user?.profile }} size={totalSize(7)} />
              <Wrappers.Primary style={{ marginHorizontal: width(3) }}>
                <Texts.Small style={{ fontFamily: 'Axiforma-SemiBold' }}>Welcome</Texts.Small>
                <Texts.TinyTitle>{user?.user_name}</Texts.TinyTitle>
              </Wrappers.Primary>
            </Wrappers.RowBasic>
            <Buttons.Colored text={'Meal Guidlines'} buttonStyle={styles.mealBtn} textStyle={styles.mealText} onPress={()=>navigate(routes.auth,{screen:routes.mealGuidlines,params:{mealguidline:true}})}/>
            </Wrappers.Row>
          </TouchableOpacity>
          <Spacers.Base />
        </Wrappers.Component>
        <TextInputs.Search editable={false} onPressInput={() => navigation.navigate(routes.search)} iconName={'search'} placeholder={'Search'} />
        <Wrappers.Component>
          <Spacers.Base />
          <Texts.Medium style={styles.title}>For You</Texts.Medium>
          <Spacers.Base />
          <FlatList
            data={videos}
            renderItem={renderVideos}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
          />
          <Spacers.Base />
          <Texts.Medium style={styles.title}>Categories</Texts.Medium>
          <Spacers.Base />
          <FlatList
            horizontal={true}
            data={categories}
            renderItem={renderCategories}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
          />
        </Wrappers.Component>
        <Spacers.Base />
        <Spacers.Base />
        <Spacers.Spacer height={height(15)} />
      </ScrollViews.KeyboardAvoiding>
        <Buttons.Colored text={'Book Private Session'} buttonStyle={styles.button}/>
    </Wrappers.Main >
  );
};

export default Home
