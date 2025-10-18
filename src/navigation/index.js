import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigation from './authNavigation';
import AppNavigation from './appNavigation';
import { routes } from '../services';
import { Splash } from '../screens/authFlow';
import { useDispatch } from 'react-redux';
import { setCurrentRoute, user_setup } from '../redux/actions';
import { navigationRef } from './rootNavigation';
import { useRoute } from '@react-navigation/native';

const MainStack = createNativeStackNavigator();

export default function Navigation() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch()
  // useEffect(() => {
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 2500);
  // });

  // if (loading) return <Splash />;
  // else

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        const currentRouteName = navigationRef?.getCurrentRoute().name
        dispatch(setCurrentRoute(currentRouteName))
      }}
      onStateChange={async () => {
        const currentRouteName = navigationRef?.getCurrentRoute().name;
        dispatch(setCurrentRoute(currentRouteName))
      }}

    >
      <MainStack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={routes.auth}>
        <MainStack.Screen name={routes.auth} component={AuthNavigation} />
        <MainStack.Screen name={routes.app} component={AppNavigation} />
      </MainStack.Navigator>
    </NavigationContainer>
  );
}
