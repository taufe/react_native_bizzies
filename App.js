import React, { Component } from 'react';
import { View, Text, SafeAreaView, LogBox } from 'react-native';
import { Provider } from 'react-redux';
import Navigation from './src/navigation'
import store from './src/redux';
export default function App() {
  LogBox.ignoreAllLogs();
  return (
    <Provider store={store}>
      <SafeAreaView style={{ flex: 1 }}>
        <Navigation />
      </SafeAreaView>
    </Provider>
  )
}