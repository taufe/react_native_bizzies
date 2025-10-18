import React, { useRef } from 'react'
import { View, Text, ImageBackground, Button } from 'react-native'
import { Buttons, Icons, Images, Spacers, Texts, Wrappers } from '../../../components';
import { appImages, routes } from '../../../services';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';
import { Popover, usePopover } from 'react-native-modal-popover';


const Welcome = ({ navigation }) => {
    const { openPopover, closePopover, popoverVisible, touchableRef, popoverAnchorRect, } = usePopover();

    return (
        <>
            <Wrappers.Main >
                <ImageBackground resizeMode='stretch' source={appImages.loginBg} style={styles.loginBg}>
                    <Images.Primary size={totalSize(20)} resizeMode={'contain'} style={styles.logo} source={appImages.logo} />
                </ImageBackground>
                <Spacers.Base />
                <Texts.MediumTitle style={styles.welcome}>WELCOME</Texts.MediumTitle>
                <Spacers.Small />
                <Texts.Large style={styles.discription}>
                    Join us as we support you along your wellness and fitness journey. We can crush your goals together!
                </Texts.Large>


                <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
                <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>
                <Spacers.Spacer height={height(18)} />
                <Buttons.Colored text={'Log In'} onPress={() => navigation.navigate(routes.signin)} />
                <Spacers.Spacer height={height(3)} />
                <Buttons.Colored text={'Sign Up'} onPress={() => navigation.navigate(routes.signup)} />
                <Spacers.Spacer height={height(3)} />
                <Icons.WithText containerStyle={styles.helpContainer} ref={touchableRef} onPress={openPopover} text={'Help'} textStyle={styles.help} />

            </Wrappers.Main>
                <Popover
                    contentStyle={styles.content}
                    arrowStyle={styles.arrow}
                    visible={popoverVisible}
                    onClose={closePopover}
                    fromRect={popoverAnchorRect}
                    supportedOrientations={['portrait', 'landscape']}>
                    <Text>Lorem ipsum!</Text>
                </Popover>


        </>

    )
}

export default Welcome