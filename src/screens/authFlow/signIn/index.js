import { View, Text, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Buttons, Icons, Images, Lines, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components';
import { appImages, routes, Validations } from '../../../services';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';
import { sign_In } from '../../../backend/auth';
import { setExploreClasses, SetShopProducts, setVideos, set_categories, user_setup } from '../../../redux/actions';
import { getAllOfCollection, getData, googleAuthentication, saveData } from '../../../backend/utility';
import { useDispatch } from 'react-redux';
import { Error } from '../../../components/toasts';
import { onPressGoogle } from '../../../services/helpingMethods';


const SignIn = ({ navigation }) => {
  const { replace, navigate } = navigation
  const dispatch = useDispatch()

  const [passwordVisible, setPasswordVisible] = useState(true)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setLoading] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [googleLoading, setGoogleLoading] = useState(false)

  const isValid = () => {
    !email ? setEmailError('Please enter your email, it is a required field') : !Validations.validateEmail(email) ? setEmailError('Email format is invalid') : setEmailError('')
    !password ? setPasswordError('Please enter your password, it is a required field') : password.length < 6 ? setPasswordError('Password should be at least 6 characters long') : setPasswordError('')
    if (email && Validations.validateEmail(email) && password.length >= 6) {
      return true
    } else {
      return false
    }
  }

  // useEffect(() => {
  //   getAllVideos()
  //   getAllCategories()
  // }, [])


  const handleLogin = () => {
    if (isValid()) {
      setLoading(true)
      sign_In(email.trim(), password).then(async uid => {
        if (uid) {
          let user_data = await getData('Users', uid)
          dispatch(user_setup(user_data))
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

          setLoading(false)
          replace(routes?.app)
        }
        else {
          setLoading(false)
        }
      }).catch(error => {
        console.log(error)
        setLoading(false)
      })
    }
  }

  const getAllVideos = () => {
    getAllOfCollection('Videos').then(res => {
      dispatch(setVideos(res))
    })
  }

  const getAllCategories = () => {
    getAllOfCollection('Category').then(res => {
      dispatch(set_categories(res))
    })
  }

  // const onPressGoogle = () => {
  //   googleAuthentication(setGoogleLoading).then((auth_user) => {
  //     const { additionalUserInfo, user } = auth_user
  //     const { profile } = additionalUserInfo
  //     const { email, picture, name } = profile
  //     const { uid } = user

  //     if (auth_user) {
  //       getData('Users', uid).then(res => {
  //         if (res?.isBlocked) {
  //           Error('You have been blocked by admin!')
  //         } else {
  //           if (res) {
  //             if (res?.gender && res?.weight) {
  //               dispatch(user_setup(res))
  //               setGoogleLoading(false)
  //               navigate(routes.home)
  //             } else {
  //               dispatch(user_setup(res))
  //               setGoogleLoading(false)
  //               navigate(routes.aboutYou)
  //             }
  //           }
  //           else {
  //             let googleUser = {
  //               email: email,
  //               user_id: uid,
  //               user_name: name
  //             }
  //             dispatch(user_setup(googleUser))
  //             saveData('Users', user.uid, googleUser)
  //             navigate(routes.aboutYou)
  //             setGoogleLoading(false)
  //           }
  //         }

  //       }).catch(err => {
  //         Error(err.message)
  //         setGoogleLoading(false)
  //       })
  //     }
  //     else {
  //       setGoogleLoading(false)
  //     }
  //   }).catch(err => {
  //     setGoogleLoading(false)
  //     Error(err.message)
  //   })

  // }


  return (
    <Wrappers.Main >
      <ScrollViews.KeyboardAvoiding>

        <ImageBackground resizeMode='stretch' source={appImages.loginBg} style={styles.loginBg}>
          <Spacers.Small />
          <Icons.Back onPress={() => navigation.goBack()} style={styles.backArrow} />
          <Images.Primary size={totalSize(20)} resizeMode={'contain'} style={styles.logo} source={appImages.logo} />
        </ImageBackground>
        <Spacers.Base />
        <Texts.MediumTitle style={styles.welcome}>LOG IN</Texts.MediumTitle>
        <Wrappers.Primary style={{ zindex: 1 }}>
          <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
        </Wrappers.Primary>
        <Spacers.Small />
        <TextInputs.Colored
          placeholder={'Email Address'}
          value={email}
          error={emailError}
          onChangeText={(e) => {
            setEmailError('')
            setEmail(e)
          }}
        />
        <Spacers.Base />

        <TextInputs.Colored
          placeholder={'Password'}
          iconName={passwordVisible ? 'eye-off' : 'eye'}
          iconType={'feather'}
          onPressIcon={() => setPasswordVisible(!passwordVisible)}
          secureTextEntry={passwordVisible}
          value={password}
          error={passwordError}
          onChangeText={(e) => {
            setPasswordError('')
            setPassword(e)
          }}

        />

        <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>
        <Spacers.Base />
        <Texts.Small onPress={() => navigation.navigate(routes.forgotPasswordEmail)} style={styles.forgotPassword}>Forget Password?</Texts.Small>
        <Spacers.Base />
        <Buttons.Colored
          isLoading={isLoading}
          text={'Log In'}
          onPress={handleLogin} />
        <Spacers.Base />

        <Lines.Horizontal1 text={'Or continue with'} textStyle={styles.orText} />
        <Spacers.Base />
        <Wrappers.Social onPressGoogle={()=>onPressGoogle(setGoogleLoading, dispatch, navigate)} googleLoading={googleLoading} />
        <Spacers.Base />
        <Texts.Medium style={styles.signup}>I don't have an account, <Texts.Medium onPress={() => navigation.navigate(routes.signup)} style={styles.signup1}>Sign Up</Texts.Medium></Texts.Medium>
        <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
      </ScrollViews.KeyboardAvoiding>

    </Wrappers.Main>
  );
};

export default SignIn;


