import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { totalSize } from 'react-native-dimension';
import { getCurrentUserId } from '../../../backend/auth';
import { getAllOfCollection, getData } from '../../../backend/utility';
import { Images, Texts, Wrappers } from '../../../components';
import { appImages, routes } from '../../../services';
import styles from './styles';
import { useDispatch } from 'react-redux';
import { setExploreClasses, SetShopProducts, setVideos, set_categories, user_setup, setPreExistingCondition } from '../../../redux/actions';
import firebase from '@react-native-firebase/app';


const Splash = ({ navigation }) => {

  const dispatch = useDispatch()

  useEffect(() => {
    CheckUserLogedIn()
  }, [])

  // useEffect(() => {
  //   getAllOfCollection('Products').then(res => {
  //     dispatch(SetShopProducts(res))
  //   })
  // }, [])

  useEffect(() => {
    const unsub = firebase.firestore()
      .collection('Videos')
      .onSnapshot(function (snapshot) {
        let videos = snapshot?.docs?.map((item) => {
          return item?.data()
        })
        dispatch(setVideos(videos))
      })
  }, [])

  useEffect(() => {
    const unsub = firebase.firestore()
      .collection('Category')
      .onSnapshot(function (snapshot) {
        let categories = snapshot?.docs?.map((item) => {
          return item?.data()
        })
        dispatch(set_categories(categories))
      })
  }, [])

  useEffect(() => {
    const unsub = firebase.firestore()
      .collection('Classes')
      .onSnapshot(function (snapshot) {
        let classes = snapshot?.docs?.map((item) => {
          return item?.data()
        })
        dispatch(setExploreClasses(classes))
      })
  }, [])

  useEffect(() => {
    const unsub = firebase.firestore()
      .collection('Products')
      .onSnapshot(function (snapshot) {
        let products = snapshot?.docs?.map((item) => {
          return item?.data()
        })
        dispatch(SetShopProducts(products))
      })
  }, [])

  const CheckUserLogedIn = async () => {
    const token = await getCurrentUserId()
    if (token) {
      getData('Users', token).then((res) => {
        if (res) {
          console.log('resss',res);
          dispatch(user_setup(res))
          dispatch(setPreExistingCondition(res?.pre_existing_condition))

          if (res?.gender) {
            navigation.replace(routes.app)
          } else {
            navigation.navigate(routes.aboutYou)
          }
        } else {
          navigation.navigate(routes.onBoarding)
        }
      })
      getAllOfCollection('Videos').then(res => {
        dispatch(setVideos(res))
      })

      getAllOfCollection('Category').then(res => {
        dispatch(set_categories(res))
      })

      getAllOfCollection('Products').then(res => {
        dispatch(SetShopProducts(res))
      })
      getAllOfCollection('Classes').then(res => {
        dispatch(setExploreClasses(res))
      })

    } else {
      navigation.navigate(routes.onBoarding)
    }
  }



  return (
    <Wrappers.Main style={styles.container}>
      <Wrappers.Primary style={styles.contentWrapper}>
        <Images.Primary size={totalSize(8)} style={styles.logo} resizeMode={'contain'} source={appImages.logo} />
        <Texts.SmallTitle style={styles.discription}>
          Instituting Lifestyle Changes for the World through Fitness and Nutrition
        </Texts.SmallTitle>
      </Wrappers.Primary>
    </Wrappers.Main>

  );
};

export default Splash;


