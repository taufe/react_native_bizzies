import React from 'react';
import { appStyles, colors } from '../../services/utilities';
import { BackIcon } from '../../components';

export const baseURL = '';
export const endPoints = {
  login: 'login',
  courses: 'rooms',
  classes: 'classes',
};
export const routes = {
  auth: 'auth',
  app: 'app',
  splash: 'splash',
  signin: 'signin',
  signup: 'signup',
  onBoarding: 'onBoarding',
  welcome: 'welcome',
  forgotPasswordEmail: 'forgotPasswordEmail',
  verifyCode: 'verifyCode',
  changePassword: 'changePassword',
  aboutYou: 'aboutYou',
  classes: 'classes',
  goals: 'goals',
  subscription: 'subscription',
  paymentMethods: 'paymentMethods',
  paymentCompleted: 'paymentCompleted',
  rateUs: 'rateUs',
  mealGuidlines:'mealGuidlines',

  home: 'home',
  videos: 'videos',
  shop: 'shop',
  profile: 'profile',
  editProfile: 'editProfile',
  changePassword: 'changePassword',
  search: 'search',
  settings: 'settings',
  aboutUs: 'aboutUs',
  privacyPolicy: 'privacyPolicy',
  termsAndConditions: 'termsAndConditions',
  notifications: 'notifications',
  contactUs: 'contactUs',
  categories: 'categories',
  yourClasses: 'yourClasses',
  joinClass: 'joinClass',
  faq: 'faq',
  productDetail: 'productDetail',
  favotites: 'favotites',

};
export const headers = {
  screenOptions: {
    // headerShown: false,
    title: 'Title',
    headerTitleAlign: 'left',
    headerStyle: [appStyles.headerStyle],
    headerTitleStyle: appStyles.headerTitleStyle,
    headerTintColor: colors.appTextColor4,
    headerBackImage: () => <BackIcon />,
    headerBackTitle: ' ',
  },
};
export const tabs = {
  tabBarOptions: {
    showLabel: false,
    tabBarActiveTintColor: colors.appColor1,
    tabBarInactiveTintColor: colors.appBgColor3,
    allowFontScaling: true,
    tabBarStyle: appStyles.tabBarStyle,
    activeBackgroundColor: '#FFFFFF40',
    tabStyle: { borderRadius: 20, marginHorizontal: 7.5, marginVertical: 2 },
  },
};
