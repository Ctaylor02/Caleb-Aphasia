import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

const Login = ({ navigation }) => {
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
    marginTop: 25,
  },
  inputField: {
    width: 350,
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 5,
    fontSize: 24,
    marginBottom: 20,
    color: 'black',
  },
  buttonContainer: {
    alignItems: 'center', // Center the button horizontally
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
});

export default Login;