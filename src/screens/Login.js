import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Dimensions, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getAuth, signInWithEmailAndPassword, setPersistence, browserLocalPersistence } from "firebase/auth";
import { useFonts } from 'expo-font';
import { getUnixTime, differenceInHours, parse, format } from 'date-fns';
import {app, db} from '../../config/firebase';
import {Database, ref, set, get, update} from 'firebase/database';

const Login = ({ route, navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = getAuth();

  const handleSignIn = async () => {
  //   signInWithEmailAndPassword(auth, email, password)
  //   .then((userCredential) => {
  //   // Signed in 
  //     const user = userCredential.user;
  //     console.log(email)
  //   // ...
  //     const uid = user.uid;
  //     const userRef = ref(db, `users/${uid}`);
  //     get(userRef)
  //       .then((snapshot) => {
  //         console.log('Inside the then');
  //         const userData = snapshot.val();
  //         const lastAnsweredTime = userData?.lastDate || '1970-01-01 00:00:00';

  //         const lastAnsweredDate = parse(lastAnsweredTime, 'yyyy,MM-dd HH:mm:ss', new Date());

  //         const currentTime = new Date();
  //         console.log(lastAnsweredDate);
  //         console.log(currentTime);
  //         const hoursDifference = differenceInHours(currentTime, lastAnsweredDate);

  //         if (hoursDifference >= 24){
  //           navigation.navigate('questions_screen');
  //         } else {
  //           console.log('You have already answered 3 questions today');
  //           navigation.navigate('main_screen');
  //         }
  //       })
  // })
  // .catch((error) => {
  //   const errorCode = error.code;
  //   const errorMessage = error.message;
  // });
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const uid = user.uid;
      const userRef = ref(db, `users/${uid}`);
      const snapshot = await get(userRef);

      if (snapshot.exists()) {
        const userData = snapshot.val();
        const lastAnsweredTime = userData?.lastDate || '1970-01-01 00:00:00';
  
        const lastAnsweredDate = parse(lastAnsweredTime, 'yyyy-MM-dd HH:mm:ss', new Date());
  
        const currentTime = new Date();
        const hoursDifference = differenceInHours(currentTime, lastAnsweredDate);
        const qNum = userData?.qNum;

        if (hoursDifference >= 24 && qNum < 21) {
          console.log(qNum);
          const formattedCurrentTime = format(currentTime, 'yyyy-MM-dd HH:mm:ss');
          await update(userRef, {lastDate: formattedCurrentTime})
          navigation.navigate('questions_screen', {userUidL: uid});
        } else {
          console.log('You have already answered 3 questions today');
          navigation.navigate('main_screen');
        }
      } else {
        console.log('User data not found');
      }
    }
    catch (error) {
      console.error(error.code, error.message);
    }
  };
  if(!loaded) {
    return null;
  }
  return (
    <KeyboardAvoidingView style={containers.kbl} behavior={'padding'} keyboardVerticalOffset={-300}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={containers.container}>
          <View style={styles.topBar}>
            { /*    <Image source={require('.')} />*/}
          </View>
          <View style={containers.headerContent}>
            <Text style={[textStyles.headerText, { marginTop: 40 }]}>Happy to see you again!</Text>
          </View>
          <View style={containers.loginContainer}>
            <View style={containers.textboxContainer}>
              <Text style={textStyles.label}>Email:</Text>
              <TextInput
                style={[styles.inputField, { color: 'black' }]}
                placeholder="username@example.com"
                fontSize={18}
                 value={email}
                 onChangeText={text => setEmail(text)}
              />
            </View>
            <View style={containers.textboxContainer}>
              <Text style={textStyles.label}>Password:</Text>
              <TextInput
                style={[styles.inputField, { color: 'black' }]}
                placeholder="Password must be 8+ characters"
                secureTextEntry={true}
                fontSize={18}
                value={password}
                onChangeText={text => setPassword(text)}
              />
            </View>
            <Text></Text>
          </View>

          <View style={containers.buttonContainer}>
            <TouchableOpacity style={[styles.loginButton, { backgroundColor: '#0d2130', height: 75, width: 200 }]} onPress={handleSignIn}>
              <Text style={textStyles.loginButtonText}>Welcome Back!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const containers = StyleSheet.create({
  kbl: {
    flex: 1,
    backgroundColor: '#555555',
  },
  container: {
    minHeight: Dimensions.get('screen').height / 1.2,
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
  },
  headerContent: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  loginContainer: {
    flex: 3,
    backgroundColor: '#0D2130',
    justifyContent: 'center',
    alignContent: 'center',
    width: "90%",
    borderRadius: 10,
    alignSelf: 'center',
    //marginTop: 20,
  },
  buttonContainer: {
    flex: 2,
    alignItems: 'center', // Center the button horizontally
    justifyContent: 'center',
    alignSelf: 'center',
  },
  textboxContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const styles = StyleSheet.create({

  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
  },

  inputField: {
    width: "90%",
    backgroundColor: '#F4F1DE',
    padding: '5%',
    borderRadius: 5,
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 24,
    marginBottom: '5%',
    color: 'black',
  },

  loginButton: {
    backgroundColor: '#0d2130',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

});

const textStyles = StyleSheet.create({
  loginButtonText: {
    fontFamily: 'LeagueSpartan-Medium',
    color: '#F4F1DE',
    fontSize: 24,
  },
  headerText: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 36,
    textAlign: 'center',
    color: '#F4F1DE',
  },
  label: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 24,
    color: '#F4F1DE',
    marginBottom: '3%',
    marginTop: '10%',
  },
});

const cornerLogo = StyleSheet.create({
  cornerLogo: {
    position: 'absolute',
    width: "30%",
    height: "10%",
    top: "4%",
    right: "0%",
  }
});

export default Login;