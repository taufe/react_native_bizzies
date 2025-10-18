import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import { Headers, Icons, Spacers, TextInputs, Wrappers } from '../../../components'
import { colors, routes } from '../../../services'
import styles from './styles'

const Settings = ({ navigation }) => {
    const [isEnabled, setIsEnabled] = useState(false);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    return (
        <Wrappers.Main >
            <Wrappers.Component>
                <Spacers.Base />
                <Headers.Primary onPressProfile={() => navigation.navigate(routes.editProfile)} title={'SETTINGS'} />
                <Spacers.Base />
            </Wrappers.Component>
            <TextInputs.ColoredwithLeftIcon onPress={() => navigation.navigate(routes.notifications)} notification switchvalue={isEnabled} onSwitchValueChange={() => setIsEnabled(!isEnabled)} iconType={'ionicon'} iconName={'ios-notifications'} inputStyle={styles.inputValue} editable={false} value={'Notification'} />
            <Spacers.Base />
            <TextInputs.ColoredwithLeftIcon onPress={() => navigation.navigate(routes.rateUs)} iconType={'antdesign'} iconName={'like2'} inputStyle={styles.inputValue} editable={false} value={'Rate Us'} />
            <Spacers.Base />
            <TextInputs.ColoredwithLeftIcon onPress={() => navigation.navigate(routes.faq)} iconType={'antdesign'} iconName={'info'} inputStyle={styles.inputValue} editable={false} value={'FAQ'} />
            <Spacers.Base />
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
        </Wrappers.Main >
    )
}

export default Settings