import firebase from '@react-native-firebase/app';
import '@react-native-firebase/auth';
import auth from '@react-native-firebase/auth';
import '@react-native-firebase/firestore';
import { getData, saveData } from './utility';
import Toast from 'react-native-root-toast'


export async function signUp(USER) {
  let success = false;
  await firebase
    .auth()
    .createUserWithEmailAndPassword(USER.email.trim(), USER.password)
    .then(async user => {
      success = user.user.uid
    })
    .catch(function (error) {
      success = false
      console.log(error)
      Toast.show(error.code + ': ' + error.message);
    });
  return success;
}

export async function sign_In(email, password, rememberme) {
  let success = false;
  await firebase
    .auth()
    .signInWithEmailAndPassword(email, password)
    .then(async user => {
      if (rememberme) {

      }
      success = user.user.uid
    })
    .catch(function (error) {
      console.log(error.code, error.message)
      success = false;

      if (error.code === 'auth/user-not-found') {
        Toast.show("The information provided does not match our records. Please try again");
      }
      else if (error.code === 'auth/wrong-password') {
        Toast.show("The password is invalid or the user does not have a password.");
      }
      else if (error.code === 'auth/unknown') {
        Toast.show("A network error (such as timeout, interrupted connection or unreachable host) has occurred");
      }

      else {
        Toast.show(error.message)
      }

    });
  return success;
}

export async function checkEmailAlreadyInUse(email, callback) {
  let emails = await firebase
    .auth()
    .fetchSignInMethodsForEmail(email.trim());

  callback(emails.length > 0)
}

export async function connectAccount(email, password, callback) {
  await firebase
    .auth()
    .signInWithEmailAndPassword(email, password)
    .then(async user => {
      if (user.user.emailVerified) {
        callback({ ...user, success: true })
      }
      else {
        success = false
        await user.user.sendEmailVerification();
        // alert(`A verification link has been sent to ${email.trim()}, please verify and try connecting again`)
        alert(`A verification link has been sent to ${email.trim()}\nPlease check your spam folder if not initially found.  Click on the link to verify your email address and then please log into Click and go again.`)

      }
    })
    .catch(function (error) {
      alert(error.code + ': ' + error.message);
      callback({ ...error, success: false })
    });
}

export function getCurrentUserId() {
  var user = firebase.auth().currentUser;

  if (user != null) {
    return user.uid;
  }
  else {
    return false
    // Toast.show('Session expired, please login again to continue')
  }
}

export async function logOut() {
  await firebase.auth().signOut().catch(error => console.log(error.code, ' ', error.message));
}

export async function ResetPasswordViaLink(email) {
  let success = true
  await firebase
    .auth().sendPasswordResetEmail(email)
    .then(function (user) {
      success = true
      // alert('Please check your email...', user)
    }).catch(function (e) {
      // console.log(e)
      success = e.message
    })
  return success
}
