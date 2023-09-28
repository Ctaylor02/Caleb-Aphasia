import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

const Signup = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.headerText, { marginTop: 40 }]}>Welcome to myAphasia!</Text>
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
        <Text style={styles.label}>Retype Password:</Text>
        <TextInput
          style={[styles.inputField, { color: 'black' }]}
          placeholder="Retype password here"
          secureTextEntry={true}
          fontSize={24}
        />
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.loginButton, { backgroundColor: '#0d2130', height: 75, width: '80%' }]}>
            <Text style={styles.loginButtonText}>Welcome Back!</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 0,
  },
  loginBox: {
    padding: 20,
    marginTop: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
  },
  label: {
    fontSize: 24,
    color: 'white',
    marginBottom: 10,
    // Remove marginTop and marginLeft
  },
  inputField: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 5,
    fontSize: 24,
    marginBottom: 20,
    color: 'black',
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  loginButton: {
    backgroundColor: '#0d2130',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  nameInput: {
    flex: 1,
  },
});

export default Signup;