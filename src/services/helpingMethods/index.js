import { UIManager, LayoutAnimation, Platform } from "react-native";
import ImageCropPicker from "react-native-image-crop-picker";
import { useDispatch } from "react-redux";
import { routes } from "../constants";
import ImagePicker from 'react-native-image-crop-picker';
import store from '../../redux';
import { getData, googleAuthentication } from "../../backend/utility";
import { Error } from "../../components/toasts";
import { user_setup } from "../../redux/actions";





export const handleAnimation = () => {
    if (Platform.OS === "android") {
        UIManager.setLayoutAnimationEnabledExperimental &&
            UIManager.setLayoutAnimationEnabledExperimental(true);
    }
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
}
export const checkExpiry = () => {
    var d1 = Date.parse("2012-11-01");
    var d2 = Date.parse("2012-11-04");
    var expiryDate = Date.parse("2020-12-18");
    var currentDate = Date.now()
    console.log(expiryDate > currentDate)
    if (expiryDate < currentDate) {
        return true
    } else {
        return false
    }
}
export const compareDate = () => {
    var date1 = new Date('December 25, 2017 01:30:00');
    var date2 = new Date('June 18, 2016 02:30:00');
    console.log(date1.getTime() > date2.getTime())
    //best to use .getTime() to compare dates
    //if (date1.getTime() === date2.getTime()) {
    //same date
    //}

    if (date1.getTime() > date2.getTime()) {
        return true
    } else {
        return false
    }
}

export const requestCameraPermission = async (setModalVisible, modalVisible) => {
    try {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: "Snapir App Camera Permission",
                    message: "Snapir App needs access to your camera",
                    buttonNeutral: "Ask Me Later",
                    buttonNegative: "Cancel",
                    buttonPositive: "OK"
                }
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                setModalVisible(!modalVisible)
            } else {
                Toast.show("Camera permission denied");
            }
        }
        else {
            setModalVisible(!modalVisible)
        }
    } catch (err) {
        console.warn(err);
    }
}
export const FromCamera = async () => {
    let img = false
    try {
        await ImageCropPicker.openCamera({
            width: 300,
            height: 400,
            cropping: true,
        }).then(image => {
            img = image

        }).catch(er => {
            console.log(er)
            img = false
        })
    } catch (error) {
        img = false
        console.log(error)
    }
    return img
}

export const FromGallary = async () => {
    let img = false
    try {
        await ImageCropPicker.openPicker({
            // mediaType: "video",
            width: 300,
            height: 400,
            cropping: true
        }).then(image => {
            console.log("tjhis is selecte image", image)
            img = image

        }).catch(er => {
            console.log(er)
            img = false
        })
    } catch (error) {
        img = false
        console.log(error)
    }
    return img
}

export const handleNavigation = () => {
    const reduxState = store.getState()
    const { currentRoute } = reduxState
    let invertTabBarColor = false
    if (
        currentRoute === routes.home ||
        currentRoute === routes.videos ||
        currentRoute === routes.shop
    ) {
        invertTabBarColor = true
    }
    const response = { invertTabBarColor }
    return response
}


export const NotificationsOpenNavigation = (remoteMessage, navigate, user) => {
    if (remoteMessage?.data?.type == 'newChatMessage') {
        navigate(routes.chat, {
            chatUser: JSON.parse(remoteMessage?.data?.sender),
            room_id: remoteMessage?.data?.room_id,
            sender: user,
        });
    } else if (remoteMessage?.data?.type == 'product') {
        navigate(routes.shop)
    }
}

export const onPressGoogle = (setGoogleLoading, dispatch, navigate) => {
    googleAuthentication(setGoogleLoading).then((auth_user) => {
      const { additionalUserInfo, user } = auth_user
      const { profile } = additionalUserInfo
      const { email, picture, name } = profile
      const { uid } = user

      if (auth_user) {
        getData('Users', uid).then(res => {
          if (res?.isBlocked) {
            Error('You have been blocked by admin!')
          } else {
            if (res) {
              if (res?.gender && res?.weight) {
                dispatch(user_setup(res))
                setGoogleLoading(false)
                navigate(routes.home)
              } else {
                dispatch(user_setup(res))
                setGoogleLoading(false)
                navigate(routes.aboutYou)
              }
            }
            else {
              let googleUser = {
                email: email,
                user_id: uid,
                user_name: name
              }
              dispatch(user_setup(googleUser))
              saveData('Users', user.uid, googleUser)
              navigate(routes.aboutYou)
              setGoogleLoading(false)
            }
          }

        }).catch(err => {
          Error(err.message)
          setGoogleLoading(false)
        })
      }
      else {
        setGoogleLoading(false)
      }
    }).catch(err => {
      setGoogleLoading(false)
      Error(err.message)
    })

  }




