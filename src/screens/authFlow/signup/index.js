import { View, Text, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Buttons, Icons, Images, Lines, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components';
import { appImages, routes, Validations } from '../../../services';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';
import { signUp } from '../../../backend/auth';
import { getAllOfCollection, getData, googleAuthentication, saveData } from '../../../backend/utility';
import { setExploreClasses, SetShopProducts, setVideos, set_categories, user_setup } from '../../../redux/actions';
import { useDispatch } from 'react-redux';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { onPressGoogle } from '../../../services/helpingMethods';

const SignUp = ({ navigation }) => {
    const { replace, navigate } = navigation
    const [email, setEmail] = useState(false)
    const [emailError, setEmailError] = useState('')
    const [userName, setUserName] = useState(false)
    const [userNameError, setUserNameError] = useState('')
    const [passwordVisible, setPasswordVisible] = useState(true)
    const [password, setPassword] = useState(false)
    const [passwordError, setPasswordError] = useState('')
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true)
    const [confirmPassword, setConfirmPassword] = useState(false)
    const [confirmPasswordError, setConfirmPasswordError] = useState('')
    const [isLoading, setLoading] = useState(false)
    const [googleLoading, setGoogleLoading] = useState(false)
    const dispatch = useDispatch()

    const isValid = () => {
        !email ? setEmailError('Please enter your email, it is a required field') : !Validations.validateEmail(email) ? setEmailError('Email format is invalid') : setEmailError('')
        !password ? setPasswordError('Please enter your password, it is a required field') : password.length < 6 ? setPasswordError('Password should be at least 6 characters long') : setPasswordError('')
        !confirmPassword ? setConfirmPasswordError('Confirm password is a required') : confirmPassword.length < 6 ? setConfirmPasswordError('Password should be at least 6 characters long') : setConfirmPasswordError('')
        password !== confirmPassword ? setConfirmPasswordError('Password not matched') : setConfirmPasswordError('')
        !userName ? setUserNameError('Please enter your name') : userName.length < 2 ? setUserNameError('username should be atleast 3 chaeacters.') : setUserNameError('')
        if (email && Validations.validateEmail(email) && userName.length > 2 && password.length >= 6 && confirmPassword.length >= 6 && (password === confirmPassword)) {
            return true
        } else {
            return false
        }
    }

    useEffect(() => {
        GoogleSignin.configure({
            webClientId: "580485724155-nldsbnp07b9j81cftle3t9pe4qri5eat.apps.googleusercontent.com",
            offlineAccess: true
        });
    }, [])

    const handleSignup = () => {
        let USER = {
            user_name: userName,
            email: email,
            password: password
        }
        if (isValid()) {
            setLoading(true)
            signUp(USER).then(async uid => {
                delete USER.password
                USER.user_id = uid
                if (uid) {
                    dispatch(user_setup(USER))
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

                    await saveData('Users', uid, USER)
                    setLoading(false)
                    navigate(routes.aboutYou)
                    // replace(routes?.app)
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
    // const onPressGoogle = () => {
    //     setGoogleLoading(true)
    //     googleAuthentication(setGoogleLoading).then((auth_user) => {
    //         if (auth_user?.additionalUserInfo?.isNewUser) {
    //             let userObject = {
    //                 user_name: auth_user?.additionalUserInfo?.profile?.name,
    //                 user_id: auth_user?.user?.uid,
    //                 email: auth_user?.additionalUserInfo?.profile?.email
    //             }
    //             saveData('Users', auth_user?.user?.uid, userObject).then((res) => {
    //                 dispatch(user_setup(res))
    //                 setGoogleLoading(false)
    //                 navigate(routes.aboutYou)
    //             }).catch(error => {
    //                 console.log("this is error", error)
    //             })
    //         } else if (!auth_user?.additionalUserInfo?.isNewUser) {
    //             console.log("thi is firest else")
    //             getData('Users', auth_user?.user?.uid).then((res) => {
    //                 if (res?.gender && res?.weight) {
    //                     console.log("thi is second if")
    //                     dispatch(user_setup(res))
    //                     setGoogleLoading(false)
    //                     navigate(routes.home)
    //                 } else {
    //                     console.log("thi is second else")
    //                     dispatch(user_setup(res))
    //                     setGoogleLoading(false)
    //                     navigate(routes.aboutYou)
    //                 }
    //             })
    //         } else {
    //             console.log("hehehehhehehehehhehehe im error")
    //         }
    //     }).catch(error => {
    //         setGoogleLoading(false)
    //         console.log("firstdfdsfds", error)
    //     })

    // }


    const onPressFacebook = () => {

    }
    const onPressApple = () => {
    }
    return (
        <Wrappers.Main >
            <ScrollViews.KeyboardAvoiding>
                <ImageBackground resizeMode='stretch' source={appImages.loginBg} style={styles.loginBg}>
                    <Spacers.Small />
                    <Icons.Back onPress={() => navigation.goBack()} style={styles.backArrow} />
                    <Images.Primary size={totalSize(20)} resizeMode={'contain'} style={styles.logo} source={appImages.logo} />
                </ImageBackground>
                <Spacers.Base />
                <Texts.MediumTitle style={styles.welcome}>SIGN UP</Texts.MediumTitle>
                <Wrappers.Primary style={{ zindex: 1 }}>
                    <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
                </Wrappers.Primary>
                <Spacers.Base />
                <TextInputs.Colored
                    placeholder={'Enter name'}
                    value={userName}
                    error={userNameError}
                    onChangeText={(e) => {
                        setUserName(e)
                        setUserNameError('')
                    }}
                />
                <Spacers.Base />
                <TextInputs.Colored
                    placeholder={'Email Address'}
                    value={email}
                    error={emailError}
                    onChangeText={(e) => {
                        setEmail(e)
                        setEmailError('')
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
                <Spacers.Base />
                <TextInputs.Colored
                    placeholder={'Confirm Password'}
                    iconName={confirmPasswordVisible ? 'eye-off' : 'eye'}
                    iconType={'feather'}
                    onPressIcon={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                    secureTextEntry={confirmPasswordVisible}
                    value={confirmPassword}
                    error={confirmPasswordError}
                    onChangeText={(e) => {
                        setConfirmPasswordError('')
                        setConfirmPassword(e)
                    }}
                />
                <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>
                <Spacers.Spacer height={height(3)} />
                <Buttons.Colored
                    isLoading={isLoading}
                    text={'Sign Up'}
                    onPress={handleSignup} />
                <Spacers.Base />
                <Lines.Horizontal1 text={'Or continue with'} textStyle={styles.orText} />
                <Spacers.Base />
                <Wrappers.Social onPressGoogle={()=>onPressGoogle(setGoogleLoading, dispatch, navigate)} onPressFacebook={onPressFacebook} onPressApple={onPressApple} googleLoading={googleLoading} />
                <Spacers.Spacer height={height(3)} />
                <Texts.Medium style={styles.signup}>I have an Account. <Texts.Medium onPress={() => navigation.navigate(routes.signin)} style={styles.signup1}>Sign In</Texts.Medium></Texts.Medium>
                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main>
    )
}

export default SignUp

