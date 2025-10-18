import React, { Component, useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { appImages, colors, HelpingMethods, routes } from '../../services';
import * as App from '../../screens/appFlow';
import * as Auth from '../../screens/authFlow';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { totalSize, width, height } from 'react-native-dimension';
// import { Icon } from 'react-native-elements';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { Buttons, Icons, Images, Spacers, Texts, Wrappers } from '../../components';
import CustomTabBar from '../../components/CustomTabBar';
import CustomTabBarButton from '../../components/CustomTabBarButton';
import { DrawerList } from '../../components/wrappers';
import Icon from 'react-native-vector-icons/Feather';
import { useSelector } from 'react-redux';
import CustomBottomTabBar from './customBottomTabBar'
import { useRoute } from '@react-navigation/native';
import { logOut } from '../../backend/auth';
import { getAllFriends, getAllOfCollection, uniqueID } from '../../backend/utility';

const Drawer = createDrawerNavigator();
const AppStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const BottomTabStack = createNativeStackNavigator();


const CustomDrawer = ({ props, navigation }) => {
  const [profile, setProfile] = useState('')
  const user_redux = useSelector(state => state?.user)
  const [user, setUser] = useState(user_redux)

  useEffect(() => {
    setUser(user_redux)
  }, [user_redux])

  const handleLogout = async () => {
    await logOut()
    navigation.replace(routes.auth)
  }

  const onPressContactUS = () => {

    getAllOfCollection('Chats').then(async (res) => {
      let getOwnChatObject = res?.find(item => item?.keys?.find(i => i == user?.user_id))
      if (getOwnChatObject) {
        let admin_id = getOwnChatObject?.keys?.find(item => item !== user?.user_id)
        let room_id = getOwnChatObject?.room_id
        let userObject = {
          room_id: room_id,
          sender: user,
          reciever: {
            name: 'Customer Service',
            user_id: admin_id
          }
        }
        navigation.navigate(routes.contactUs, { userObject: userObject })
        navigation.closeDrawer()
      } else {
        let room_id = await uniqueID()
        let userObject = {
          room_id: room_id,
          sender: user,
          reciever: {
            user_name: 'Customer Service',
            user_id: 'nhkC5zMR4oSCphh1UDHid61yFlZ2'
          }
        }
        navigation.navigate(routes.contactUs, { userObject: userObject })
        navigation.closeDrawer()
      }

    })
  }

  return (
    <Wrappers.Main >
      <Wrappers.Component>
        <Spacers.Base />
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.closeDrawer()} >

          <Icons.Back1 style={{ alignSelf: 'flex-start' }} name={'arrowleft'} type={'antdesign'} />
        </TouchableOpacity>
        <Spacers.Base />
        <TouchableOpacity activeOpacity={1}
          onPress={() => {
            navigation.navigate(routes.profile)
            navigation.closeDrawer()
          }}>
          <Wrappers.RowBasic>
            <Images.Round
              source={!user?.profile ? appImages.dummyUser : { uri: profile?.path ?? user?.profile }}
              size={totalSize(8)} />
            <Wrappers.Primary style={{ marginHorizontal: width(3) }}>
              <Texts.Small style={{ fontFamily: 'Axiforma-SemiBold' }}>Welcome</Texts.Small>
              <Texts.TinyTitle>{user?.user_name}</Texts.TinyTitle>
            </Wrappers.Primary>
          </Wrappers.RowBasic>
        </TouchableOpacity>
      </Wrappers.Component>
      <DrawerContentScrollView {...props}>
        <Spacers.Small />
        <Wrappers.Component>
          <DrawerList title={'Favorite'}
            onPress={() => {
              navigation.navigate(routes.favotites)
              navigation.closeDrawer()
            }}
          />
          <DrawerList title={'Settings'}
            onPress={() => {
              navigation.navigate(routes.settings)
              navigation.closeDrawer()
            }}
          />
          <DrawerList title={'About Us'}
            onPress={() => {
              navigation.navigate(routes.aboutUs)
              navigation.closeDrawer()
            }}
          />
          <DrawerList title={'Contact Us'}
            onPress={onPressContactUS}
          />
          <DrawerList title={'Privacy Policy'}
            onPress={() => {
              navigation.navigate(routes.aboutUs, { screen: 'PrivacyPolicy' })
              navigation.closeDrawer()
            }}
          />
          <DrawerList title={'Terms & Conditions'}
            onPress={() => {
              navigation.navigate(routes.aboutUs, { screen: 'TermsAndConditions' })
              navigation.closeDrawer()
            }}
          />
        </Wrappers.Component>
        <Spacers.Small />
        <Buttons.Bordered
          text={'Log Out'}
          onPress={handleLogout}
          containerStyle={styles.borderBtnContainer}
          buttonStyle={styles.borderButton}
          textStyle={{ color: colors.primary, }}
          iconName={'logout'}
          iconType={'simple-line-icon'}
          iconSize={totalSize(2.5)}
        />
      </DrawerContentScrollView>

      <Wrappers.Primary style={{ bottom: 20, }} >
        <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={{ fontWeight: 'bold', color: colors.primary }} />

      </Wrappers.Primary>

    </Wrappers.Main >
  );
};
const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: width(70),
        },
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      {/* <Drawer.Screen
        name={'Tab'}
        component={TabNavigation}
      /> */}

      <Drawer.Screen
        name={'Tab'}
        component={BottomTabNavigation}
      />

    </Drawer.Navigator>
  );
};

const BottomTabNavigation = () => {
  const app = useSelector(state => state)
  const { currentRoute } = app
  const invertColors = HelpingMethods.handleNavigation().invertTabBarColor
  return (
    <>
      <BottomTabStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName={routes.home}
      >
        <BottomTabStack.Screen name={routes.home} component={App.Home} />
        <BottomTabStack.Screen name={routes.videos} component={App.Videos} />
        <BottomTabStack.Screen name={routes.shop} component={App.Shop} />

      </BottomTabStack.Navigator>
      <CustomBottomTabBar
        invertColors={invertColors}
        currentRoute={currentRoute}
      />
    </>
  )
}


function TabNavigation({ navigation }) {

  return (
    <Tab.Navigator
      // tabBar={props => <CustomTabBar {...props} />}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        // tabBarShowLabel: false,
        tabBarInactiveTintColor: colors.textColor3,
        tabBarActiveTintColor: colors.appBgColor1,
        tabBarStyle: styles.tabBarStyle,
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === routes.home) {
            iconName = focused ? 'home' : 'home';
          } else if (route.name === routes.videos) {
            iconName = focused ? 'youtube' : 'youtube';
          } else if (route.name === routes.shop) {
            iconName = focused ? 'shopping-bag' : 'shopping-bag';
          }

          return <Icon name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name={routes.home}
        component={App.Home}
        options={{
          tabBarButton: props => <CustomTabBarButton route="home" {...props} />,
        }}
      />
      <Tab.Screen
        name={routes.videos}
        component={App.Videos}
        options={{
          tabBarButton: props => <CustomTabBarButton {...props} />,
        }}
      />
      <Tab.Screen
        name={routes.shop}
        component={App.Shop}
        options={{
          tabBarButton: props => <CustomTabBarButton {...props} />,
        }}
      />

    </Tab.Navigator>
  );
}

const AppNavigation = () => {
  return (
    <AppStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={'Drawer'}
    >
      <AppStack.Screen name={'Drawer'} component={DrawerNavigation} />
      <AppStack.Screen name={routes.profile} component={App.Profile} />
      <AppStack.Screen name={routes.classes} component={Auth.Classes} />
      <AppStack.Screen name={routes.goals} component={Auth.Goals} />
      <AppStack.Screen name={routes.editProfile} component={App.EditProfile} />
      <AppStack.Screen name={routes.changePassword} component={App.ChangePassword} />
      <AppStack.Screen name={routes.search} component={App.Search} />
      <AppStack.Screen name={routes.settings} component={App.Settings} />
      <AppStack.Screen name={routes.aboutUs} component={App.AboutUs} />
      <AppStack.Screen name={routes.rateUs} component={App.RateUs} />
      <AppStack.Screen name={routes.notifications} component={App.Notifications} />
      <AppStack.Screen name={routes.contactUs} component={App.ContactUs} />
      <AppStack.Screen name={routes.categories} component={App.Categories} />
      <AppStack.Screen name={routes.yourClasses} component={App.YourClasses} />
      <AppStack.Screen name={routes.joinClass} component={App.JoinClass} />
      <AppStack.Screen name={routes.faq} component={App.Faq} />
      <AppStack.Screen name={routes.productDetail} component={App.ProductDetail} />
      <AppStack.Screen name={routes.favotites} component={App.Favorites} />


    </AppStack.Navigator>
  );
};



export default AppNavigation;

const styles = StyleSheet.create({
  tabBarStyle: {
    position: 'absolute',
    backgroundColor: colors.appBgColor1,
    borderTopWidth: 0,
    bottom: 15,
    right: 10,
    left: 10,
    height: 92,
    // height: height(8),
    // backgroundColor: 'transparent',
    // borderTopWidth: 0,
  },
  //DRAWER
  borderButton: {
    borderRadius: totalSize(1.5),
    borderColor: colors.primary,
    alignItems: 'flex-start'
  },
  borderBtnContainer: {
    marginLeft: width(4)
  },
  helpContainer: {
    alignSelf: 'center'
  }
});