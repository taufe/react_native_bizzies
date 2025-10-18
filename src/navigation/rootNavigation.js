import * as React from 'react';
import { createNavigationContainerRef } from "@react-navigation/native"
//export const navigationRef = React.createRef();
export const navigationRef = createNavigationContainerRef()

export function navigate(name, params) {
  navigationRef.current?.navigate(name, params);
}
export function push(name, params) {
  navigationRef.current?.push(name, params);
}
export function goBack() {
  navigationRef.current?.goBack();
}
export function getCurrentRoute() {
  navigationRef?.current?.getCurrentRoute();
}
export function toggleDrawer() {
  navigationRef?.current?.toggleDrawer();
}