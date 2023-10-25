import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const Login = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });
  if(!loaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <Text style={[styles.headerText, { marginTop: 40 }]}>Happy to see you again!</Text>
      <View style={styles.loginBox}>
        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={[styles.inputField, { color: 'black' }]}
          placeholder="Enter email here"
          fontSize={24}
        />
        <Text style={styles.label}>Password:</Text>
        <TextInput
          style={[styles.inputField, { color: 'black' }]}
          placeholder="Enter password here"
          secureTextEntry={true}
          fontSize={24}
        />
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.loginButton, { backgroundColor: '#0d2130', height: 75, width: 200 }]} onPress={() => navigation.navigate("main_screen")}>
            <Text style={styles.loginButtonText}>Welcome Back!</Text>
          </TouchableOpacity>
        </View>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginBox: {
    padding: '15%',
    //marginTop: 20,
  },
  headerText: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 36,
    textAlign: 'center',
    color: 'white',
  },
  label: {
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 24,
    color: 'white',
    marginBottom: '3%',
    marginTop: '10%',
  },
  inputField: {
    width: 350,
    backgroundColor: '#f5f5f5',
    padding: '5%',
    borderRadius: 5,
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: 24,
    marginBottom: '5%',
    color: 'black',
  },
  buttonContainer: {
    alignItems: 'center', // Center the button horizontally
    marginTop: '35%',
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
});

export default Login;