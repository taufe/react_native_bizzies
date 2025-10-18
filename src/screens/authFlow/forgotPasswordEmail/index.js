import { View, Text, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Icons, Images, Lines, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components';
import { appImages, routes, Validations } from '../../../services';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';
import { ResetPasswordViaLink } from '../../../backend/auth';
import Toast from 'react-native-root-toast';

const ForgotPasswordEmail = ({ navigation }) => {
    const [email, setEmail] = useState(false)
    const [emailError, setEmailError] = useState('')
    const [isLoading, setLoading] = useState(false)
    const isValid = () => {
        !email ? setEmailError('Please enter your email, it is a required field') : !Validations.validateEmail(email) ? setEmailError('Email format is invalid') : setEmailError('')
        if (email && Validations.validateEmail(email)) {
            return true
        } else {
            return false
        }
    }

    const SendLink = () => {
        if (isValid()) {
            setLoading(true)
            ResetPasswordViaLink(email)
                .then(res => {
                    if (res) {
                        Toast.show('A link has been sent to your email')
                        setLoading(false)
                        navigation.goBack()
                    }
                    else setLoading(false)
                }).catch(err => {
                    console.log(err)
                    setLoading(false)
                })
        }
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
                <Texts.MediumTitle style={styles.welcome}>FORGOT PASSWORD</Texts.MediumTitle>
                <Spacers.Small />
                <Wrappers.Primary style={{ zindex: 1 }}>
                    <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
                </Wrappers.Primary>
                <Texts.Medium style={styles.discription}>
                    To reset your password, enter the email address you used to sign up.
                </Texts.Medium>
                <Spacers.Spacer height={height(3)} />
                <TextInputs.Colored
                    placeholder={'Email Address'}
                    value={email}
                    error={emailError}
                    onChangeText={(e) => {
                        setEmailError('')
                        setEmail(e)
                    }}
                />
                <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>

                <Spacers.Spacer height={height(27)} />
                <Buttons.Colored
                    isLoading={isLoading}
                    text={'Send Reset Link'}
                    onPress={SendLink} />
                <Spacers.Base />

                <Spacers.Base />

                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
            </ScrollViews.KeyboardAvoiding>

        </Wrappers.Main>
    )
}

export default ForgotPasswordEmail