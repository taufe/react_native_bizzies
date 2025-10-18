import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { routes } from '../../services';
import * as Auth from '../../screens/authFlow';

const AuthStack = createNativeStackNavigator();

const AuthNavigation = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={routes.splash}
    >
      <AuthStack.Screen name={routes.splash} component={Auth.Splash} />
      <AuthStack.Screen name={routes.signin} component={Auth.SignIn} />
      <AuthStack.Screen name={routes.signup} component={Auth.SignUp} />
      <AuthStack.Screen name={routes.onBoarding} component={Auth.OnBoardings} />
      <AuthStack.Screen name={routes.welcome} component={Auth.Welcome} />
      <AuthStack.Screen name={routes.forgotPasswordEmail} component={Auth.ForgotPasswordEmail} />
      <AuthStack.Screen name={routes.verifyCode} component={Auth.VerifyCode} />
      <AuthStack.Screen name={routes.changePassword} component={Auth.ChangePassword} />
      <AuthStack.Screen name={routes.aboutYou} component={Auth.AboutYou} />
      <AuthStack.Screen name={routes.classes} component={Auth.Classes} />
      <AuthStack.Screen name={routes.goals} component={Auth.Goals} />
      <AuthStack.Screen name={routes.subscription} component={Auth.Subscription} />
      <AuthStack.Screen name={routes.paymentMethods} component={Auth.PaymentMethods} />
      <AuthStack.Screen name={routes.paymentCompleted} component={Auth.PaymentCompleted} />
      <AuthStack.Screen name={routes.mealGuidlines} component={Auth.MealGuidlines} />
    </AuthStack.Navigator>
  );
};

export default AuthNavigation;
