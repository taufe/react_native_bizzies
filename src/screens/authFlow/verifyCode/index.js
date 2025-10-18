import { View, Text, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Icons, Images, Lines, Spacers, TextInputs, Texts, Wrappers } from '../../../components';
import { appImages, routes } from '../../../services';
import { height, totalSize } from 'react-native-dimension';
import styles from './styles';
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const VerifyCode = ({ navigation }) => {
    const [value, setValue] = useState('');

    const ref = useBlurOnFulfill({ value, });
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });
    return (
        <Wrappers.Main >
            <ImageBackground resizeMode='stretch' source={appImages.loginBg} style={styles.loginBg}>
                <Spacers.Small />
                <Icons.Back onPress={() => navigation.goBack()} style={styles.backArrow} />
                <Images.Primary size={totalSize(20)} resizeMode={'contain'} style={styles.logo} source={appImages.logo} />
            </ImageBackground>
            <Spacers.Base />
            <Wrappers.Primary style={{ zindex: 1 }}>
                <Wrappers.Primary style={styles.bgCircle}></Wrappers.Primary>
            </Wrappers.Primary>
            <Texts.MediumTitle style={styles.welcome}>FORGOT PASSWORD</Texts.MediumTitle>
            <Spacers.Small />
            <Texts.Medium style={styles.discription}>
                Enter 4 digit code we just sent you on your given email address.
            </Texts.Medium>
            <Spacers.Base />
            <Wrappers.Primary style={styles.inputCode}>

                <CodeField
                    ref={ref}
                    {...props}
                    // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
                    value={value}
                    onChangeText={setValue}
                    // cellCount={CELL_COUNT}
                    // rootStyle={styles.codeFieldRoot}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    renderCell={({ index, symbol, isFocused, style }) => (
                        <Texts.Medium
                            key={index}
                            style={[styles.cell, isFocused && styles.focusCell]}
                            onLayout={getCellOnLayoutHandler(index)}>
                            {symbol || (isFocused ? <Cursor /> : null)}
                        </Texts.Medium>
                    )}
                />

            </Wrappers.Primary>
            <Wrappers.Primary style={styles.bgCircleHalf}></Wrappers.Primary>
            <Spacers.Spacer height={height(3)} />
            <Texts.Small style={styles.send}>Don't receive code <Texts.Small style={styles.send1}>send aginn</Texts.Small></Texts.Small>
            {/* <Spacers.Spacer height={height(3)} /> */}

            <Spacers.Spacer height={height(23)} />
            <Buttons.Colored text={'Verify'} onPress={() => navigation.navigate(routes.changePassword)} />
            <Spacers.Base />

            <Spacers.Base />

        </Wrappers.Main>
    )
}

export default VerifyCode