import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';



const Welcome = ({ navigation }) => {
  const [loaded] = useFonts({
    'LeagueSpartan-Regular': require('../../assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-Medium': require('../../assets/fonts/LeagueSpartan-Medium.ttf'),
  });

  if(!loaded) {
    return null;
  }

  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.topBar}>
        { /*    <Image source={require('.')} />*/}
      </View>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>myAphasia</Text>
        <Text style={textStyles.textStyle}>A personal SLP, right in your pocket</Text>
      </View>
      <View style={viewStyles.container2}>
        <Text style={textStyles.heading2}>Get Started:</Text>
        <View style={viewStyles.buttonContainer}>
          <TouchableOpacity onPress={() => navigation.navigate("signup_screen")} sytle={viewStyles.buttonContainer}>
            <Text style={textStyles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', bottom: 2, marginLeft: 20, marginRight: 20 }}>
        <View style={{ flex: 1, height: 2, backgroundColor: 'white' }} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginRight: 20 }}>
        <View style={{ flex: 1, height: 2, backgroundColor: 'white' }} />
      </View>
      <View style={viewStyles.container3}>
        <Text style={textStyles.heading2}>Returning Users:</Text>
        <View style={viewStyles.buttonContainer}>
          <TouchableOpacity onPress={() => navigation.navigate("login_screen")} sytle={viewStyles.buttonContainer}>
            <Text style={textStyles.buttonText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}


const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
  },

  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
  },

  content: {
    top: '7%',
    justifyContent: 'top',
  },
  container2: {
    flex: 1,
    alignItems: 'center',
    top: 125,
  },
  buttonContainer: {
    margin: 20,
    width: 250,
    height: 85,
    backgroundColor: '#0d2130',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container3: {
    flex: 1,
    alignItems: 'center',
    top: 75,
  }
});

const textStyles = StyleSheet.create({
  title: {
    color: '#F4F1DE',
    fontSize: 60,
    fontFamily: 'LeagueSpartan-Medium',
    fontWeight: '500',
    position: 'relative',
    textAlign: "center",
    //top: '0%',
  },

  textStyle: {
    color: '#F4F1DE',
    position: 'relative',
    fontSize: 20,
    fontFamily: 'LeagueSpartan-Medium',
  },

  heading2: {
    color: '#F4F1DE',
    fontSize: 40,
    fontFamily: 'LeagueSpartan-Medium',
    position: 'relative',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 50,
    color: '#F4F1DE',
    fontFamily: 'LeagueSpartan-Medium',
  }
});

export default Welcome;