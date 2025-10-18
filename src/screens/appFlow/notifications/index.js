import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { Headers, Icons, Spacers, Texts, Wrappers } from '../../../components'
import { colors } from '../../../services'
import { height, totalSize, width } from 'react-native-dimension'
import styles from './styles'
import { notification } from '../../../services/constants/dummyData'

const Notifications = () => {

    const renderNotifications = ({ item }) => {
        return (
            <Wrappers.Card style={{ padding: 15, margin: 7 }}>
                {item?.notification ? (
                    <Wrappers.RowBasic>
                        <Icons.Button buttonColor={colors.iconColor1} iconColor={colors.appBgColor1} iconSize={totalSize(2.3)} buttonStyle={styles.button} iconName={'wallet'} iconType={'antdesign'} />
                        <Wrappers.Primary>
                            <Texts.Medium>{item?.title}</Texts.Medium>
                            <Texts.Small style={styles.description}>{item?.message}</Texts.Small>
                        </Wrappers.Primary>
                    </Wrappers.RowBasic>
                ) :
                    <>
                        <Texts.Medium>{item?.title}</Texts.Medium>
                        <Texts.Small style={styles.description}>{item?.message}</Texts.Small>
                    </>
                }

            </Wrappers.Card>
        )
    }
    return (
        <Wrappers.Main>
            <Wrappers.Component>
                <Spacers.Base />
                <Headers.Primary title={'NOTIFICATION'} />
                <Spacers.Base />
                <Texts.Medium>Today</Texts.Medium>
                <Spacers.Base />

            </Wrappers.Component>

            <FlatList
                data={notification}
                renderItem={renderNotifications}
                keyExtractor={item => item.id}
            />
        </Wrappers.Main>
    )
}

export default Notifications