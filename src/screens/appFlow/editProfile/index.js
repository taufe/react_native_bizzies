import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { BottomSheet, Buttons, Headers, Icons, Images, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components'
import styles from './styles'
import ImageCropPicker from 'react-native-image-crop-picker';
import { appImages, colors, routes } from '../../../services';
import { height, totalSize, width } from 'react-native-dimension';
import ImagePicker from 'react-native-image-crop-picker';
import { cameraPicker, FromCamera, FromGallary, gallaryPicker, openCamera } from '../../../services/helpingMethods';
import { useDispatch, useSelector } from 'react-redux'
import { saveData, uploadProfileImage } from '../../../backend/utility';
import { user_setup } from '../../../redux/actions';
import Toast from 'react-native-root-toast';
import { ResetPasswordViaLink } from '../../../backend/auth';

const EditProfile = ({ navigation }) => {
    const [profile, setProfile] = useState('')

    const [email, setEmail] = useState('')
    const [nameError, setNameError] = useState('')
    const user_redux = useSelector(state => state?.user)
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState(user_redux)
    const [name, setName] = useState(user?.user_name)

    const dispatch = useDispatch()
    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])

    const Validation = () => {
        !name ? setNameError('please enter your name') : name.length < 3 ? setNameError('username should be atleast 3 characters') : setNameError('')
        if (name.length > 2) {
            return true
        } else return false
    }
    const RBSheet1 = useRef();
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
    const handleSave = async () => {
        if (Validation()) {
            setLoading(true)
            if (profile?.path || name != user?.user_name) {
                let updatedUser = {
                    ...user,
                    user_name: name,
                }
                let img = false
                if (profile?.path) {
                    let fileName = profile?.path?.substring(profile?.path?.lastIndexOf('/') + 1)
                    img = await uploadProfileImage(profile?.path, fileName)
                    updatedUser.profile = img
                }
                dispatch(user_setup(updatedUser))
                navigation.goBack()
                saveData('Users', user?.user_id, updatedUser)
                setLoading(false)
            } else {
                setLoading(false)
            }
        } else {
            console.log('enter username');
        }
    }
    const handle_change_password = () => {
        ResetPasswordViaLink(user?.email).then(res => {
            if (res) {
                Toast.show('A password reset link has been sent to your email')
            }
        }).catch(err => {
            console.log(err)
        })
    }
    return (
        <Wrappers.Main >
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Primary title={'EDIT PROFILE'} />
                    <Spacers.Base />
                    <TouchableOpacity activeOpacity={0.8} onPress={() => RBSheet1.current.open()}>
                        <Images.Round
                            source={user?.profile || profile?.path ?  { uri: profile?.path ?? user?.profile } :appImages.dummyUser }
                            size={totalSize(10)}
                            style={styles.profile} />
                        <Icons.Button
                            buttonStyle={styles.editIcon}
                            iconName={'camerao'}
                            iconType={'antdesign'}
                            iconColor={colors.textColor3} iconSize={totalSize(1.75)}
                            onPress={() => RBSheet1.current.open()}
                        />
                    </TouchableOpacity>
                    <Spacers.Small />
                    <Texts.TinyTitle style={styles.userName}>{user?.user_name}</Texts.TinyTitle>
                    <Spacers.Spacer height={height(3)} />
                    <Spacers.Base />
                    <Texts.Medium>Name</Texts.Medium>
                    <Spacers.Small />
                </Wrappers.Component>
                <TextInputs.Bordered error={nameError} value={name} onChangeText={res => setName(res)} />
                <Wrappers.Component>
                    <Spacers.Base />
                    <Texts.Medium>Email</Texts.Medium>
                </Wrappers.Component>
                <Spacers.Small />
                <TextInputs.Bordered editable={false} value={user?.email} onChangeText={res => setEmail(res)} />
                <Spacers.Spacer height={height(25)} />
                <Buttons.Bordered onPress={handle_change_password} text={'Change Password'} />
                <Spacers.Base />
                <Buttons.Colored isLoading={loading} onPress={handleSave} text={'Save'} />
                <Spacers.DoubleBase />
                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
                <BottomSheet.Primary heights={height(25)} onCameraPress={openCamera} onGalleryPress={openGallery} onClosePress={() => RBSheet1.current.close()} innerRef={RBSheet1} />
            </ScrollViews.KeyboardAvoiding>

        </Wrappers.Main >
    )
}

export default EditProfile