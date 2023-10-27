import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, AsyncStorage } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { getAuth, createUserWithEmailAndPassword, initializeAuth, getReactNativePersistence } from "firebase/auth";
import {app} from '../../config/firebase';

const Signup = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });
  const auth = getAuth()

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    console.log("test")
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        console.log(email)
        // Handle success
        navigation.navigate('main_screen');
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // Handle error
      });
      console.log("end")
  };

  if (!loaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.headerText]}>Welcome to myAphasia!</Text>
      <View style={styles.textBoxArea}>
        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={[styles.inputField, { color: 'black' }]}
          placeholder="Enter email here"
          fontSize={24}
          value={email}
          onChangeText={text => setEmail(text)}
        />
        <View style={styles.nameContainer}>
          <View style={[styles.nameInput, { marginRight: 10 }]}>
            <Text style={styles.label}>First Name:</Text>
            <TextInput
              style={[styles.inputField, { color: 'black' }]}
              placeholder="Enter first name here"
              fontSize={24}
            />
          </View>
          <View style={[styles.nameInput, { marginLeft: 10 }]}>
            <Text style={styles.label}>Last Name:</Text>
            <TextInput
              style={[styles.inputField, { color: 'black' }]}
              placeholder="Enter last name here"
              fontSize={24}
            />
          </View>
        </View>
        <Text style={styles.label}>Password:</Text>
        <TextInput
          style={[styles.inputField, { color: 'black' }]}
          placeholder="Enter password here"
          secureTextEntry={true}
          fontSize={24}
          value={password}
          onChangeText={text => setPassword(text)}
        />
        <Text style={styles.label}>Retype Password:</Text>
        <TextInput
          style={[styles.inputField, { color: 'black' }]}
          placeholder="Retype password here"
          secureTextEntry={true}
          fontSize={24}
        />
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.loginButton, { backgroundColor: '#0d2130', height: 75, width: '80%' }]}>
            {/* <Text style={styles.loginButtonText}onPress={() => navigation.navigate("main_screen")}>Welcome Back!</Text> */}
            <Text style={styles.loginButtonText}onPress={handleSignUp}>Welcome Back!</Text>
          </TouchableOpacity>
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    //alignItems: 'center',
    justifyContent: 'center',
  },
  textBoxArea: {
    padding: '5%',
    marginTop: '15%',
  },
  headerText: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 36,
    textAlign: 'center',
    marginTop: '15%',
    color: 'white',
  },
  label: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 24,
    color: 'white',
  },
  inputField: {
    fontFamily: 'LeagueSpartan-Medium',
    width: '100%',
    backgroundColor: '#f5f5f5',
    //cant be percentage with current set up
    padding: 15,
    borderRadius: 5,
    fontSize: 24,
    marginBottom: '10%',
    //marginTop: '1%',
    color: 'black',
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: '15%',
  },
  loginButton: {
    backgroundColor: '#0d2130',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    fontFamily: 'LeagueSpartan-Medium',
    color: 'white',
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