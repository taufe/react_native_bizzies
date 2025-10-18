import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { BottomSheet, Headers, Icons, Images, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components'
import styles from './styles'
import ImageCropPicker from 'react-native-image-crop-picker';
import { appImages, colors, routes } from '../../../services';
import { height, totalSize, width } from 'react-native-dimension';
import ImagePicker from 'react-native-image-crop-picker';
import { cameraPicker, FromCamera, FromGallary, gallaryPicker, openCamera } from '../../../services/helpingMethods';
import { useSelector } from 'react-redux';



const Profile = ({ navigation }) => {
    const [profile, setProfile] = useState({ path: '' })
    const RBSheet1 = useRef();

    const user_redux = useSelector(state => state.user)
    const [user, setUser] = useState(user_redux)
    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])

    const openCamera = async () => {
        let image = await FromCamera()
        RBSheet1.current.close()
        setProfile(image)
    }


    const openGallery = async () => {
        let image = await FromGallary()
        RBSheet1.current.close()
        setProfile(image)

    }
    return (
        <Wrappers.Main >
            <Wrappers.Component>
                <Spacers.Base />
                <Headers.Profile onPressProfile={() => navigation.navigate(routes.editProfile)} title={'PROFILE'} />
                <Spacers.Base />
                <Images.Round
                    source={user?.profile ? { uri: user?.profile } : appImages.dummyUser}
                    size={totalSize(10)}
                    style={styles.profile} />
                {/* <Icons.Button
                    buttonStyle={styles.editIcon}
                    iconName={'camerao'}
                    iconType={'antdesign'}
                    iconColor={colors.textColor3} iconSize={totalSize(1.75)}
                    onPress={() => RBSheet1.current.open()}
                /> */}
                <Spacers.Small />
                <Texts.TinyTitle style={styles.userName}>{user?.user_name}</Texts.TinyTitle>
                <Spacers.Spacer height={height(3)} />
                <Wrappers.Row>
                    <Texts.Medium style={styles.title}>Work Out Level</Texts.Medium>
                    <Texts.Small onPress={() => navigation.navigate(routes.classes, { editProfile: 'true' })} style={styles.change}>Change</Texts.Small>
                </Wrappers.Row>
                <Spacers.Small />
            </Wrappers.Component>
            <TextInputs.Colored inputStyle={styles.inputValue} editable={false} value={user?.workout_level} />
            <Spacers.Base />
            <Wrappers.Component>
                <Wrappers.Row >
                    <Texts.Medium style={styles.title}>Your Goal</Texts.Medium>
                    <Texts.Small onPress={() => navigation.navigate(routes.goals, { editProfile: 'true' })} style={styles.change}>Change</Texts.Small>
                </Wrappers.Row>
            </Wrappers.Component>
            <Spacers.Small />
            <TextInputs.Colored inputStyle={styles.inputValue} editable={false} value={user?.goal} />
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
            <BottomSheet.Primary heights={height(25)} onCameraPress={openCamera} onGalleryPress={openGallery} onClosePress={() => RBSheet1.current.close()} innerRef={RBSheet1} />
        </Wrappers.Main >
    )
}

export default Profile