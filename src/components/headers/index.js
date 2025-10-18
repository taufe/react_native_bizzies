import React from 'react';
import { appGifs, appImages, colors, routes } from '../../services';
import { Icons, Texts, Wrappers } from '..';
import { Image, StatusBar, StyleSheet, TouchableOpacity } from 'react-native';
import { height, totalSize, width } from 'react-native-dimension';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ScreenWrapper } from 'react-native-screen-wrapper'




export const Main = ({ title, onPress }) => {
  const navigation = useNavigation();

  return (
    <Wrappers.RowBasic>
      <Icons.Back1 onPress={() => navigation.goBack()} />
      <Texts.SmallTitle style={{ color: colors.primary, textAlign: 'center', flex: 1 }}>{title}</Texts.SmallTitle>
    </Wrappers.RowBasic>
  );
};

export const Primary = ({ title, onPress, barStyle, statusBarColor }) => {
  const navigation = useNavigation();

  return (
    <ScreenWrapper
      style={{ flex: 1, backgroundColor: 'pink' }}
      barStyle={barStyle ? barStyle : 'dark-content'} statusBarColor={statusBarColor ? statusBarColor : 'transparent'}   >
      <Wrappers.RowBasic>
        <Icons.Back1 onPress={() => navigation.goBack()} />
        <Texts.SmallTitle style={{ color: colors.primary, textAlign: 'center', flex: 1, fontSize: totalSize(2) }}>{title}</Texts.SmallTitle>
      </Wrappers.RowBasic>
    </ScreenWrapper>
  );
};

export const Profile = ({ left, title, onPress, onPressLeft, barStyle, statusBarColor, onPressProfile, customerService, onPressNotification }) => {
  const navigation = useNavigation();

  return (
    <ScreenWrapper
      // style={{ flex: 1, backgroundColor: 'pink' }}
      barStyle={barStyle ? barStyle : 'dark-content'} statusBarColor={statusBarColor ? statusBarColor : 'transparent'}   >
      <Wrappers.Row style={{}}>
        {
          left ?
            <TouchableOpacity onPress={onPressLeft}>
              {left}
            </TouchableOpacity>
            : <Icons.Back1 style={{}} onPress={() => navigation.goBack()} />}
        <Texts.SmallTitle style={{ color: colors.primary, textAlign: 'center', fontSize: totalSize(2), }}>{title}</Texts.SmallTitle>
        {
          customerService ?
            <Icons.Primary onPressIcon={onPressNotification} iconName={'notifications'} iconType={'ionicon'} iconColor={colors.textColor3} /> :
            <Texts.Small onPress={onPressProfile} style={{ textDecorationLine: 'underline', }}>Edit Profile</Texts.Small>
        }

      </Wrappers.Row>
    </ScreenWrapper>
  );
};



