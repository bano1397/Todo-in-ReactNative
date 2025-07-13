import { getAuth, GoogleAuthProvider, signInWithCredential ,createUserWithEmailAndPassword,signOut} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
// import useAuthStore from '../store/Store';
export async function onGoogleButtonPress() {
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const signInResult = await GoogleSignin.signIn();

    let idToken = signInResult.idToken || signInResult?.data?.idToken;
    if (!idToken) throw new Error('No ID token found');

    const googleCredential = GoogleAuthProvider.credential(idToken);

    const auth = getAuth();
    const userCredential = await signInWithCredential(auth, googleCredential);

    return userCredential; 
  } catch (error) {
    console.error('Google Sign-In error:', error);
    throw error;
  }
}

export const signUpWithEmail = async (email, password) => {
    const auth = getAuth();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log('User account created & signed in!');
      return userCredential;
    } catch (error) {
      console.error('Signup error:', error.message);
      throw error;
    }
  };
  
  // export const logout = async () => {
  //   const auth = getAuth();
  //   try {
  //     await signOut(auth);
  //     if (auth.currentUser?.providerData?.some(provider => provider.providerId === 'google.com')) {
  //       await GoogleSignin.signOut();
        
  //     }
  //     // The auth state change will be detected by your RootNavigator
  //   } catch (error) {
  //     console.error('Logout error:', error);
  //     throw error;
  //   }
  // };     

// export const logout = async () => {
//   const auth = getAuth();
//   const { clearStore } = useAuthStore.getState();

//   try {
//     // ✅ Check provider BEFORE signing out
//     const isGoogleProvider = auth?.currentUser?.providerData?.some(
//       provider => provider.providerId === 'google.com'
//     );

//     await signOut(auth);
//     clearStore();
//     if (isGoogleProvider) {
//       await GoogleSignin.revokeAccess();
//       await GoogleSignin.signOut();
//     }

//     await AsyncStorage.clear();
//     console.log('User signed out and storage cleared.');
//   } catch (error) {
//     console.error('Logout error:', error);
//     throw error;
//   }
// };
