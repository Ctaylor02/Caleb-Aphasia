import React, {useState, useEffect} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Dimensions, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, AsyncStorage } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { getAuth, createUserWithEmailAndPassword, initializeAuth, getReactNativePersistence } from "firebase/auth";
import {app, db} from '../../config/firebase';
import {Database, ref, set} from 'firebase/database';
import questionData from '../../assets/myAphasiaQuestions.json'
import bcrypt, { hash } from 'react-native-bcrypt';
import { format, getUnixTime} from 'date-fns';

const Signup = ({ route, navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });
  const auth = getAuth()

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fName, setfName] = useState('');
  const [lName, setlName] = useState('');

  const handleSignUp = () => {
    console.log('test');
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const uid = user.uid;
        console.log(email);

        // Hash the password using bcrypt
        bcrypt.hash(password, 10, (err, hash) => {
          if (err) {
            console.error(err);
            return;
          }

          const currentDate = format(new Date(), 'yyyy-MM-dd HH:mm:ss');

          const initialQuestions = {};
          Object.keys(questionData.questions).forEach((key) => {
            initialQuestions[questionData.questions[key]] = {
              response: '',
            };
          });

          set(ref(db, 'users/' + uid), {
            email: email,
            password: hash,
            fName: fName,
            lName: lName,
            questions: initialQuestions,
            qNum: 1,
            lastDate: currentDate,
          })
            .then(() => {
              console.log('Data Submitted');
              console.log('Inside Signup UID: ', uid);
              navigation.navigate('questions_screen', {userUidS: uid});
              
            })
            .catch((error) => {
              console.log(error);
            });
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };
  
  if (!loaded) {
    return null;
  }


  return (
    <KeyboardAvoidingView style={containers.kbl} behavior={'padding'} keyboardVerticalOffset={-300}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
        <View style={styles.topBar}>
            { /*    <Image source={require('.')} />*/}
          </View>
          <View style={containers.headerContent}>
            <Text style={[styles.headerText]}>Welcome to myAphasia!</Text>
          </View>
          <View style={styles.textBoxArea}>
            <Text style={styles.label}>Email:</Text>

            <TextInput
              style={[styles.inputField, { color: 'black' }]}
              placeholder="username@example.com"
              fontSize={18}
              value={email}
              onChangeText={text => setEmail(text)}
            />
            <View style={styles.nameContainer}>
              <View style={[styles.nameInput, { marginRight: 10 }]}>
                <Text style={styles.label}>First Name:</Text>
                <TextInput
                  style={[styles.inputField, { color: 'black' }]}
                  placeholder="John"
                  fontSize={18}
                  value={fName}
                  onChangeText={text => setfName(text)}
                />
              </View>
              <View style={[styles.nameInput, { marginLeft: 10 }]}>
                <Text style={styles.label}>Last Name:</Text>
                <TextInput
                  style={[styles.inputField, { color: 'black' }]}
                  placeholder="Doe"
                  fontSize={18}
                  value={lName}
                  onChangeText={text => setlName(text)}
                />
              </View>
            </View>
            <Text style={styles.label}>Password:</Text>
            <TextInput
              style={[styles.inputField, { color: 'black' }]}
              placeholder="Enter password here"
              secureTextEntry={true}
              fontSize={18}
              value={password}
              onChangeText={text => setPassword(text)}
            />
            <Text style={styles.label}>Retype Password:</Text>
            <TextInput
              style={[styles.inputField, { color: 'black' }]}
              placeholder="Retype password here"
              secureTextEntry={true}
              fontSize={18}
            />
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.loginButton, { backgroundColor: '#0d2130', height: 75, width: '80%' }]}>
              <Text style={styles.loginButtonText}onPress={handleSignUp}>Welcome Back!</Text>
            </TouchableOpacity>
          </View>

          <StatusBar style="auto" />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
const containers = StyleSheet.create({
  kbl: {
    flex: 1,
    backgroundColor: '#235880',
  },
  headerContent: {
    marginTop: '15%',
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    //alignItems: 'center',
    //justifyContent: 'center',
  },
  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
  },

  textBoxArea: {
    flex: 6,
    backgroundColor: '#0D2130',
    justifyContent: 'center',
    alignContent: 'center',
    width: "90%",
    borderRadius: 10,
    alignSelf: 'center',
    padding: '5%',
  },
  headerText: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 36,
    textAlign: 'center',
    //marginTop: '15%',
    color: '#F4F1DE',
  },
  label: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 24,
    color: '#F4F1DE',
  },
  inputField: {
    fontFamily: 'LeagueSpartan-Medium',
    width: '100%',
    backgroundColor: '#F4F1DE',
    //cant be percentage with current set up
    padding: 15,
    borderRadius: 5,
    fontSize: 24,
    marginBottom: '4%',
    //marginTop: '1%',
    color: 'black',
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: '15%',
    flex: 2,
  },
  loginButton: {
    backgroundColor: '#0d2130',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    fontFamily: 'LeagueSpartan-Medium',
    color: '#F4F1DE',
    fontSize: 24,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameInput: {
    flex: 1,
  },
});

export default Signup;