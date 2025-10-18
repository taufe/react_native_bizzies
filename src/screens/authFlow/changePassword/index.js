import { View, Text, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Icons, Images, Lines, Spacers, TextInputs, Texts, Wrappers } from '../../../components';
import { appImages, routes } from '../../../services';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';

const ChangePassword = ({ navigation }) => {
    const [passwordVisible, setPasswordVisible] = useState(true)
    const [password, setPassword] = useState('')
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true)
    const [confirmPassword, setConfirmPassword] = useState('')
    return (
        <Wrappers.Main >
            <ImageBackground resizeMode='stretch' source={appImages.loginBg} style={styles.loginBg}>
                <Spacers.Small />
                <Icons.Back onPress={() => navigation.goBack()} style={styles.backArrow} />
                <Images.Primary size={totalSize(20)} resizeMode={'contain'} style={styles.logo} source={appImages.logo} />
            </ImageBackground>
            <Spacers.Base />
            <Texts.MediumTitle style={styles.welcome}>FORGOT PASSWORD</Texts.MediumTitle>
            <Spacers.Small />
            <Texts.Medium style={styles.discription}>
                Enter and confirm a new password.
            </Texts.Medium>
            <Wrappers.Primary style={{ zindex: 1 }}>
                <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
            </Wrappers.Primary>
            <Spacers.Base />
            <TextInputs.Colored
                placeholder={'Password'}
                iconName={passwordVisible ? 'eye-off' : 'eye'}
                iconType={'feather'}
                onPressIcon={() => setPasswordVisible(!passwordVisible)}
                secureTextEntry={passwordVisible}
                value={password}
                onChangeText={(e) => setPassword(e)}
            />
            <Spacers.Base />
            <TextInputs.Colored
                placeholder={'Confirm Password'}
                iconName={confirmPasswordVisible ? 'eye-off' : 'eye'}
                iconType={'feather'}
                onPressIcon={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                secureTextEntry={confirmPasswordVisible}
                value={confirmPassword}
                onChangeText={(e) => setConfirmPassword(e)}
            />
            <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>

            <Spacers.Spacer height={height(23)} />
            <Buttons.Colored text={'Reset'} onPress={() => navigation.navigate(routes.signin)} />
            <Spacers.Base />

            <Spacers.Base />

        </Wrappers.Main>
    )
}

export default ChangePassword