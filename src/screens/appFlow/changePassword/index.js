import { View, Text } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Headers, Icons, ScrollViews, Spacers, TextInputs, Wrappers } from '../../../components'
import styles from './styles'
import { colors, routes } from '../../../services'
import { height } from 'react-native-dimension'

const ChangePassword = ({ navigation }) => {
    const [email, setEmail] = useState('')

    return (
        <Wrappers.Main >
            <ScrollViews.KeyboardAvoiding>

                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Primary title={'CHANGE PASSWORD'} />
                    <Spacers.Spacer height={height(3)} />
                </Wrappers.Component>
                <TextInputs.Bordered placeholderTextColor={colors.textColor3} placeholder={'Old Password'} value={email} onChangeText={res => setEmail(res)} />
                <Spacers.Base />
                <TextInputs.Bordered placeholderTextColor={colors.textColor3} placeholder={'New Password'} value={email} onChangeText={res => setEmail(res)} />
                <Spacers.Base />
                <TextInputs.Bordered placeholderTextColor={colors.textColor3} placeholder={'Confirm New Password'} value={email} onChangeText={res => setEmail(res)} />
                <Spacers.Spacer height={height(55)} />
                <Buttons.Colored onPress={() => navigation.navigate(routes.profile)} text={'Save'} />
                <Spacers.Base />
                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />

            </ScrollViews.KeyboardAvoiding>

        </Wrappers.Main >
    )
}

export default ChangePassword